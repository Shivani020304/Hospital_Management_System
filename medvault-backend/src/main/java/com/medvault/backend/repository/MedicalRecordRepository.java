package com.medvault.backend.repository;

import com.medvault.backend.entity.MedicalRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MedicalRecordRepository extends JpaRepository<MedicalRecord, Long> {

    List<MedicalRecord> findByPatientIdOrderByCreatedAtDesc(Long patientId);

    List<MedicalRecord> findByPatientIdAndRecordTypeOrderByCreatedAtDesc(Long patientId, String recordType);

    Long countByPatientId(Long patientId);

    Long countByPatientIdAndRecordType(Long patientId, String recordType);

    List<MedicalRecord> findByTitleAndPatientId(String title, Long patientId);
}
