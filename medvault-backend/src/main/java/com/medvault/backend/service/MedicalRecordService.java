package com.medvault.backend.service;

import com.medvault.backend.dto.MedicalRecordDTO;
import com.medvault.backend.entity.MedicalRecord;
import com.medvault.backend.model.*;
import com.medvault.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class MedicalRecordService {

    @Autowired
    private MedicalRecordRepository medicalRecordRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private DocumentPermissionRepository permissionRepository;

    private static final String UPLOAD_DIR = "uploads/medical-records/";

    public List<MedicalRecordDTO> getPatientRecords(Long userId) {
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));

        List<MedicalRecord> records = medicalRecordRepository
            .findByPatientIdOrderByCreatedAtDesc(patient.getPatientId());

        return records.stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    public List<MedicalRecordDTO> getPatientRecordsByType(Long userId, String recordType) {
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));

        List<MedicalRecord> records = medicalRecordRepository
            .findByPatientIdAndRecordTypeOrderByCreatedAtDesc(patient.getPatientId(), recordType);

        return records.stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @Transactional
    public MedicalRecordDTO uploadRecord(Long userId, String title, String description,
                                       String recordType, MultipartFile file) throws IOException {
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));

        MedicalRecord record = new MedicalRecord();
        record.setPatientId(patient.getPatientId());
        record.setTitle(title);
        record.setDescription(description);
        record.setRecordType(recordType);

        if (file != null && !file.isEmpty()) {
            String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            Path uploadPath = Paths.get(UPLOAD_DIR);

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            record.setFileName(file.getOriginalFilename());
            record.setFilePath(filePath.toString());
            record.setFileSize(file.getSize());
        }

        record = medicalRecordRepository.save(record);
        return convertToDTO(record);
    }

    public MedicalRecordDTO getRecord(Long userId, Long recordId) {
        MedicalRecord record = medicalRecordRepository.findById(recordId)
            .orElseThrow(() -> new RuntimeException("Record not found"));

        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));

        if (!record.getPatientId().equals(patient.getPatientId())) {
            throw new RuntimeException("Unauthorized access to record");
        }

        return convertToDTO(record);
    }

    @Transactional
    public void deleteRecord(Long userId, Long recordId) {
        MedicalRecord record = medicalRecordRepository.findById(recordId)
            .orElseThrow(() -> new RuntimeException("Record not found"));

        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));

        if (!record.getPatientId().equals(patient.getPatientId())) {
            throw new RuntimeException("Unauthorized access to record");
        }

        // Delete file if exists
        if (record.getFilePath() != null) {
            try {
                Files.deleteIfExists(Paths.get(record.getFilePath()));
            } catch (IOException e) {
                // Log error but don't fail the operation
                System.err.println("Failed to delete file: " + e.getMessage());
            }
        }

        medicalRecordRepository.delete(record);
    }

    public byte[] downloadRecord(Long userId, Long recordId) throws IOException {
        MedicalRecord record = medicalRecordRepository.findById(recordId)
            .orElseThrow(() -> new RuntimeException("Record not found"));

        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));

        if (!record.getPatientId().equals(patient.getPatientId())) {
            throw new RuntimeException("Unauthorized access to record");
        }

        if (record.getFilePath() == null) {
            throw new RuntimeException("No file attached to this record");
        }

        Path filePath = Paths.get(record.getFilePath());
        if (!Files.exists(filePath)) {
            throw new RuntimeException("File not found on server");
        }

        return Files.readAllBytes(filePath);
    }

    public MedicalRecordDTO getRecordForDoctor(Long userId, Long recordId) {
        MedicalRecord record = medicalRecordRepository.findById(recordId)
            .orElseThrow(() -> new RuntimeException("Record not found"));

        Doctor doctor = doctorRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));

        if (!hasPermissionForRecord(doctor.getDoctorId(), record.getRecordId(), "VIEW")) {
            throw new RuntimeException("Doctor does not have permission to view this record");
        }

        return convertToDTO(record);
    }

    public byte[] downloadRecordForDoctor(Long userId, Long recordId) throws IOException {
        MedicalRecord record = medicalRecordRepository.findById(recordId)
            .orElseThrow(() -> new RuntimeException("Record not found"));

        Doctor doctor = doctorRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));

        if (!hasPermissionForRecord(doctor.getDoctorId(), record.getRecordId(), "VIEW")) {
            throw new RuntimeException("Doctor does not have permission to view this record");
        }

        if (record.getFilePath() == null) {
            throw new RuntimeException("No file attached to this record");
        }

        Path filePath = Paths.get(record.getFilePath());
        if (!Files.exists(filePath)) {
            throw new RuntimeException("File not found on server");
        }

        return Files.readAllBytes(filePath);
    }

    public MedicalRecordDTO findRecordForDoctorByTitle(Long doctorId, Long patientId, String title) {
        List<MedicalRecord> records = findRecordsByTitleAndPatientId(title, patientId);
        if (records.isEmpty()) {
            throw new RuntimeException("Medical record not found");
        }

        // Find the first record that the doctor has permission to view
        for (MedicalRecord record : records) {
            if (hasPermissionForRecord(doctorId, record.getRecordId(), "VIEW")) {
                return convertToDTO(record);
            }
        }

        throw new RuntimeException("Doctor does not have permission to view this record");
    }

    public List<MedicalRecord> findRecordsByTitleAndPatientId(String title, Long patientId) {
        return medicalRecordRepository.findByTitleAndPatientId(title, patientId);
    }

    public boolean hasPermissionForRecord(Long doctorId, Long recordId, String action) {
        MedicalRecord record = medicalRecordRepository.findById(recordId)
            .orElseThrow(() -> new RuntimeException("Record not found"));

        // Check if doctor has permission for this specific document
        List<DocumentPermission> permissions = permissionRepository
            .findByPatient_PatientIdAndDoctor_DoctorIdAndDocumentNameAndStatus(
                record.getPatientId(),
                doctorId,
                record.getTitle(),
                DocumentPermission.PermissionStatus.ACTIVE
            );

        if (permissions.isEmpty()) {
            return false;
        }

        DocumentPermission permission = permissions.get(0);

        // Check if permission is expired
        if (permission.getExpiryDate().isBefore(java.time.LocalDate.now())) {
            return false;
        }

        // Check access level
        if (action.equals("VIEW") && (permission.getAccessLevel() == DocumentPermission.AccessLevel.VIEW ||
                                     permission.getAccessLevel() == DocumentPermission.AccessLevel.EDIT)) {
            return true;
        }

        if (action.equals("EDIT") && permission.getAccessLevel() == DocumentPermission.AccessLevel.EDIT) {
            return true;
        }

        return false;
    }

    public List<MedicalRecordDTO> getRecordsForDoctor(Long doctorId, Long patientId) {
        Doctor doctor = doctorRepository.findById(doctorId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));

        Patient patient = patientRepository.findById(patientId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));

        List<MedicalRecord> allRecords = medicalRecordRepository
            .findByPatientIdOrderByCreatedAtDesc(patient.getPatientId());

        return allRecords.stream()
            .filter(record -> hasPermissionForRecord(doctorId, record.getRecordId(), "VIEW"))
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    private MedicalRecordDTO convertToDTO(MedicalRecord record) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

        MedicalRecordDTO dto = new MedicalRecordDTO();
        dto.setRecordId(record.getRecordId());
        dto.setPatientId(record.getPatientId());
        dto.setTitle(record.getTitle());
        dto.setDescription(record.getDescription());
        dto.setRecordType(record.getRecordType());
        dto.setFileName(record.getFileName());
        dto.setFilePath(record.getFilePath());
        dto.setFileUrl(record.getFilePath() != null ? "/api/medical-records/" + record.getRecordId() + "/download" : null);
        dto.setFileSize(record.getFileSize());
        dto.setCreatedAt(record.getCreatedAt().format(formatter));
        dto.setUpdatedAt(record.getUpdatedAt() != null ? record.getUpdatedAt().format(formatter) : null);

        return dto;
    }
}
