// DocumentPermissionService.java
package com.medvault.backend.service;

import com.medvault.backend.dto.*;
import com.medvault.backend.model.*;
import com.medvault.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DocumentPermissionService {
    
    @Autowired
    private DocumentPermissionRepository permissionRepository;
    
    @Autowired
    private PatientRepository patientRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Transactional
    public PermissionResponseDTO grantPermission(Long userId, PermissionRequestDTO request) {
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
            .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        // Check if permission already exists
        List<DocumentPermission> existing = permissionRepository
            .findByPatient_PatientIdAndDoctor_DoctorIdAndDocumentNameAndStatus(
                patient.getPatientId(), 
                doctor.getDoctorId(), 
                request.getDocumentName(),
                DocumentPermission.PermissionStatus.ACTIVE
            );
        
        if (!existing.isEmpty()) {
            throw new RuntimeException("Permission already granted for this document");
        }
        
        DocumentPermission permission = new DocumentPermission();
        permission.setPatient(patient);
        permission.setDoctor(doctor);
        permission.setDocumentName(request.getDocumentName());
        permission.setAccessLevel(DocumentPermission.AccessLevel.valueOf(request.getAccessLevel()));
        
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        permission.setExpiryDate(LocalDate.parse(request.getExpiryDate(), formatter));
        
        permission.setStatus(DocumentPermission.PermissionStatus.ACTIVE);
        
        permission = permissionRepository.save(permission);
        
        return convertToResponse(permission);
    }
    
    public List<PermissionResponseDTO> getPatientPermissions(Long userId) {
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        List<DocumentPermission> permissions = permissionRepository
            .findByPatient_PatientIdOrderByGrantedAtDesc(patient.getPatientId());
        
        // Update expired permissions
        permissions.forEach(p -> {
            if (LocalDate.now().isAfter(p.getExpiryDate()) && 
                p.getStatus() == DocumentPermission.PermissionStatus.ACTIVE) {
                p.setStatus(DocumentPermission.PermissionStatus.EXPIRED);
                permissionRepository.save(p);
            }
        });
        
        return permissions.stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    public List<PermissionResponseDTO> getDoctorPermissions(Long userId) {
        Doctor doctor = doctorRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        List<DocumentPermission> permissions = permissionRepository
            .findByDoctor_DoctorIdAndStatusOrderByGrantedAtDesc(
                doctor.getDoctorId(), 
                DocumentPermission.PermissionStatus.ACTIVE
            );
        
        return permissions.stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    @Transactional
    public void revokePermission(Long permissionId, Long userId) {
        DocumentPermission permission = permissionRepository.findById(permissionId)
            .orElseThrow(() -> new RuntimeException("Permission not found"));
        
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        if (!permission.getPatient().getPatientId().equals(patient.getPatientId())) {
            throw new RuntimeException("Unauthorized to revoke this permission");
        }
        
        permission.setStatus(DocumentPermission.PermissionStatus.REVOKED);
        permission.setRevokedAt(LocalDateTime.now());
        
        permissionRepository.save(permission);
    }
    
    @Transactional
    public PermissionResponseDTO updatePermission(Long permissionId, Long userId, PermissionUpdateDTO update) {
        DocumentPermission permission = permissionRepository.findById(permissionId)
            .orElseThrow(() -> new RuntimeException("Permission not found"));
        
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        if (!permission.getPatient().getPatientId().equals(patient.getPatientId())) {
            throw new RuntimeException("Unauthorized to update this permission");
        }
        
        if (update.getAccessLevel() != null) {
            permission.setAccessLevel(DocumentPermission.AccessLevel.valueOf(update.getAccessLevel()));
        }
        
        if (update.getExpiryDate() != null) {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
            permission.setExpiryDate(LocalDate.parse(update.getExpiryDate(), formatter));
        }
        
        permission = permissionRepository.save(permission);
        
        return convertToResponse(permission);
    }
    
    private PermissionResponseDTO convertToResponse(DocumentPermission permission) {
        DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        DateTimeFormatter datetimeFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        
        PermissionResponseDTO dto = new PermissionResponseDTO();
        dto.setPermissionId(permission.getPermissionId());
        dto.setPatientId(permission.getPatient().getPatientId());
        dto.setPatientName(permission.getPatient().getFirstName() + " " + 
                         permission.getPatient().getLastName());
        dto.setDoctorId(permission.getDoctor().getDoctorId());
        dto.setDoctorName("Dr. " + permission.getDoctor().getFirstName() + " " + 
                        permission.getDoctor().getLastName());
        dto.setDoctorSpecialization(permission.getDoctor().getSpecialization());
        dto.setDocumentName(permission.getDocumentName());
        dto.setAccessLevel(permission.getAccessLevel().toString());
        dto.setExpiryDate(permission.getExpiryDate().format(dateFormatter));
        dto.setStatus(permission.getStatus().toString());
        dto.setGrantedAt(permission.getGrantedAt().format(datetimeFormatter));
        
        if (permission.getRevokedAt() != null) {
            dto.setRevokedAt(permission.getRevokedAt().format(datetimeFormatter));
        }
        
        return dto;
    }
}