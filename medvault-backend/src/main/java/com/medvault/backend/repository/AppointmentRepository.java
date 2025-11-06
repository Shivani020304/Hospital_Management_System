package com.medvault.backend.repository;

import com.medvault.backend.model.Appointment;
import com.medvault.backend.model.Appointment.AppointmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    
    // Find all appointments for a specific patient
    List<Appointment> findByPatient_PatientId(Long patientId);
    
    // Find all appointments for a specific doctor
    List<Appointment> findByDoctor_DoctorId(Long doctorId);
    
    // Find appointments by status for a patient
    List<Appointment> findByPatient_PatientIdAndStatus(Long patientId, AppointmentStatus status);
    
    // Find appointments by status for a doctor
    List<Appointment> findByDoctor_DoctorIdAndStatus(Long doctorId, AppointmentStatus status);
    
    // Count appointments by status for a patient
    Long countByPatient_PatientIdAndStatus(Long patientId, AppointmentStatus status);
    
    // Count appointments by status for a doctor
    Long countByDoctor_DoctorIdAndStatus(Long doctorId, AppointmentStatus status);
    
    // Count total appointments for a patient
    Long countByPatient_PatientId(Long patientId);
    
    // Count total appointments for a doctor
    Long countByDoctor_DoctorId(Long doctorId);
}