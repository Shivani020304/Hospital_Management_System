package com.medvault.backend.repository;

import com.medvault.backend.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    
    List<Feedback> findByPatientId(Long patientId);
    
    List<Feedback> findByDoctorId(Long doctorId);
    
    List<Feedback> findByAppointmentId(Long appointmentId);
    
    boolean existsByAppointmentId(Long appointmentId);
}