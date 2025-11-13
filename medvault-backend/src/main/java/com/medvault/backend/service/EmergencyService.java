package com.medvault.backend.service;

import com.medvault.backend.dto.*;
import com.medvault.backend.model.*;
import com.medvault.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmergencyService {
    
    @Autowired
    private EmergencyRepository emergencyRepository;
    
    @Autowired
    private PatientRepository patientRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Transactional
    public EmergencyResponseDTO createEmergencyRequest(Long userId, EmergencyRequestDTO request) {
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        EmergencyRequest emergency = new EmergencyRequest();
        emergency.setPatient(patient);
        emergency.setUrgencyLevel(EmergencyRequest.UrgencyLevel.valueOf(request.getUrgencyLevel()));
        emergency.setSymptoms(request.getSymptoms());
        emergency.setLocation(request.getLocation());
        emergency.setContactNumber(request.getContactNumber());
        emergency.setAdditionalInfo(request.getAdditionalInfo());
        emergency.setStatus(EmergencyRequest.RequestStatus.PENDING);
        
        emergency = emergencyRepository.save(emergency);
        
        return convertToResponse(emergency);
    }
    
    public List<EmergencyResponseDTO> getPatientEmergencyRequests(Long userId) {
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        List<EmergencyRequest> requests = emergencyRepository
            .findByPatient_PatientIdOrderByCreatedAtDesc(patient.getPatientId());
        
        return requests.stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    public List<EmergencyResponseDTO> getDoctorPendingEmergencies(Long userId) {
        Doctor doctor = doctorRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        List<EmergencyRequest> requests = emergencyRepository
            .findByStatusOrderByUrgencyLevelDescCreatedAtDesc(EmergencyRequest.RequestStatus.PENDING);
        
        return requests.stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    @Transactional
    public EmergencyResponseDTO respondToEmergency(Long emergencyId, Long userId, EmergencyResponseRequest response) {
        EmergencyRequest emergency = emergencyRepository.findById(emergencyId)
            .orElseThrow(() -> new RuntimeException("Emergency request not found"));

        Doctor doctor = doctorRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));

        emergency.setRespondedBy(doctor);
        emergency.setResponseMessage(response.getResponseMessage());
        emergency.setStatus(EmergencyRequest.RequestStatus.RESPONDED);
        emergency.setRespondedAt(LocalDateTime.now());

        emergency = emergencyRepository.save(emergency);

        return convertToResponse(emergency);
    }

    @Transactional
    public EmergencyResponseDTO cancelEmergencyRequest(Long emergencyId, Long userId) {
        EmergencyRequest emergency = emergencyRepository.findById(emergencyId)
            .orElseThrow(() -> new RuntimeException("Emergency request not found"));

        // Verify that the user is the patient who made the request
        if (!emergency.getPatient().getUser().getUserId().equals(userId)) {
            throw new RuntimeException("You can only cancel your own emergency requests");
        }

        // Only allow cancellation of pending or accepted requests
        if (emergency.getStatus() != EmergencyRequest.RequestStatus.PENDING &&
            emergency.getStatus() != EmergencyRequest.RequestStatus.ACCEPTED) {
            throw new RuntimeException("Cannot cancel a request that is already responded to or completed");
        }

        emergency.setStatus(EmergencyRequest.RequestStatus.CANCELLED);
        emergency.setRespondedAt(LocalDateTime.now());

        emergency = emergencyRepository.save(emergency);

        return convertToResponse(emergency);
    }
    
    private EmergencyResponseDTO convertToResponse(EmergencyRequest request) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

        EmergencyResponseDTO dto = new EmergencyResponseDTO();
        dto.setRequestId(request.getEmergencyId());
        dto.setPatientId(request.getPatient().getPatientId());
        dto.setPatientName(request.getPatient().getFirstName() + " " + request.getPatient().getLastName());
        dto.setUrgencyLevel(request.getUrgencyLevel().toString());
        dto.setSymptoms(request.getSymptoms());
        dto.setLocation(request.getLocation());
        dto.setContactNumber(request.getContactNumber());
        dto.setAdditionalInfo(request.getAdditionalInfo());
        dto.setStatus(request.getStatus().toString());
        dto.setCreatedAt(request.getCreatedAt().format(formatter));

        if (request.getRespondedBy() != null) {
            dto.setRespondedByName("Dr. " + request.getRespondedBy().getFirstName() +
                                 " " + request.getRespondedBy().getLastName());
        }

        dto.setResponseMessage(request.getResponseMessage());

        if (request.getRespondedAt() != null) {
            dto.setRespondedAt(request.getRespondedAt().format(formatter));
        }

        return dto;
    }
}