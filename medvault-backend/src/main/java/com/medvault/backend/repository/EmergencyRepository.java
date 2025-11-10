package com.medvault.backend.repository;

import com.medvault.backend.model.EmergencyRequest;
import com.medvault.backend.model.EmergencyRequest.RequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EmergencyRepository extends JpaRepository<EmergencyRequest, Long> {
    
    List<EmergencyRequest> findByPatient_PatientIdOrderByCreatedAtDesc(Long patientId);
    
    List<EmergencyRequest> findByStatusOrderByUrgencyLevelDescCreatedAtDesc(RequestStatus status);
    
    Long countByPatient_PatientIdAndStatus(Long patientId, RequestStatus status);
}