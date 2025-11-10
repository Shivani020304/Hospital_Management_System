// package com.medvault.backend.service;

// import com.medvault.backend.dto.EmergencyRequestDTO;
// import com.medvault.backend.model.EmergencyRequest;
// import com.medvault.backend.model.EmergencyRequest.EmergencyStatus;
// import com.medvault.backend.repository.EmergencyRequestRepository;
// import lombok.RequiredArgsConstructor;
// import org.springframework.stereotype.Service;
// import java.util.List;

// @Service
// @RequiredArgsConstructor
// public class EmergencyRequestService {
    
//     private final EmergencyRequestRepository emergencyRequestRepository;
    
//     public EmergencyRequest createEmergencyRequest(Long patientId, EmergencyRequestDTO dto) {
//         EmergencyRequest request = new EmergencyRequest();
//         request.setPatientId(patientId);
//         request.setLocation(dto.getLocation());
//         request.setDescription(dto.getDescription());
//         request.setUrgencyLevel(dto.getUrgencyLevel());
//         request.setStatus(EmergencyStatus.PENDING);
        
//         return emergencyRequestRepository.save(request);
//     }
    
//     public List<EmergencyRequest> getPatientEmergencyRequests(Long patientId) {
//         return emergencyRequestRepository.findByPatientIdOrderByCreatedAtDesc(patientId);
//     }
    
//     public List<EmergencyRequest> getAllEmergencyRequests() {
//         return emergencyRequestRepository.findAll();
//     }
    
//     public EmergencyRequest updateStatus(Long requestId, EmergencyStatus status) {
//         EmergencyRequest request = emergencyRequestRepository.findById(requestId)
//                 .orElseThrow(() -> new RuntimeException("Emergency request not found"));
        
//         request.setStatus(status);
//         return emergencyRequestRepository.save(request);
//     }
    
//     public void deleteEmergencyRequest(Long requestId) {
//         emergencyRequestRepository.deleteById(requestId);
//     }
// }