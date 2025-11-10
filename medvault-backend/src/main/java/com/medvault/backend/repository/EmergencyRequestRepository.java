// package com.medvault.backend.repository;

// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.stereotype.Repository;

// import com.medvault.backend.model.EmergencyRequest;
// import com.medvault.backend.model.EmergencyRequest.EmergencyStatus;

// import java.util.List;

// @Repository
// public interface EmergencyRequestRepository extends JpaRepository<EmergencyRequest, Long> {
    
//     List<EmergencyRequest> findByPatientId(Long patientId);
    
//     List<EmergencyRequest> findByStatus(EmergencyStatus status);
    
//     List<EmergencyRequest> findByPatientIdOrderByCreatedAtDesc(Long patientId);
// }