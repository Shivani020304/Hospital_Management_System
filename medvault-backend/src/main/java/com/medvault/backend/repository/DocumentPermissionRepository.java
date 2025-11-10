// DocumentPermissionRepository.java
package com.medvault.backend.repository;

import com.medvault.backend.model.DocumentPermission;
import com.medvault.backend.model.DocumentPermission.PermissionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DocumentPermissionRepository extends JpaRepository<DocumentPermission, Long> {
    
    List<DocumentPermission> findByPatient_PatientIdOrderByGrantedAtDesc(Long patientId);
    
    List<DocumentPermission> findByDoctor_DoctorIdAndStatusOrderByGrantedAtDesc(
        Long doctorId, 
        PermissionStatus status
    );
    
    List<DocumentPermission> findByPatient_PatientIdAndDoctor_DoctorIdAndDocumentNameAndStatus(
        Long patientId, 
        Long doctorId, 
        String documentName, 
        PermissionStatus status
    );
    
    Long countByPatient_PatientIdAndStatus(Long patientId, PermissionStatus status);
    
    Long countByDoctor_DoctorIdAndStatus(Long doctorId, PermissionStatus status);
}