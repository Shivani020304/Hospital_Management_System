package com.medvault.backend.service;

import com.medvault.backend.dto.*;
import com.medvault.backend.model.*;
import com.medvault.backend.model.Appointment.AppointmentStatus;
import com.medvault.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AppointmentService {
    
    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Autowired
    private PatientRepository patientRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Transactional
    public AppointmentResponse bookAppointment(Long userId, AppointmentRequest request) {
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient profile not found"));
        
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
            .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        if (!doctor.getIsAvailable()) {
            throw new RuntimeException("Doctor is not accepting appointments");
        }
        
        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        
        DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        DateTimeFormatter timeFormatter = DateTimeFormatter.ofPattern("HH:mm");
        
        appointment.setAppointmentDate(LocalDate.parse(request.getAppointmentDate(), dateFormatter));
        appointment.setAppointmentTime(LocalTime.parse(request.getAppointmentTime(), timeFormatter));
        
        appointment.setReason(request.getReason());
        appointment.setNotes(request.getNotes());
        appointment.setStatus(AppointmentStatus.PENDING);
        
        appointment = appointmentRepository.save(appointment);
        
        return convertToResponse(appointment);
    }
    
    public List<AppointmentResponse> getPatientAppointments(Long userId) {
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));

        List<Appointment> appointments = appointmentRepository
            .findByPatient_PatientId(patient.getPatientId());

        return appointments.stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }

    public List<AppointmentResponse> getPatientCompletedAppointments(Long userId) {
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));

        List<Appointment> appointments = appointmentRepository
            .findByPatient_PatientIdAndStatus(patient.getPatientId(), AppointmentStatus.COMPLETED);

        return appointments.stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    public List<AppointmentResponse> getDoctorAppointments(Long userId) {
        Doctor doctor = doctorRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        List<Appointment> appointments = appointmentRepository
            .findByDoctor_DoctorId(doctor.getDoctorId());
        
        return appointments.stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    public List<AppointmentResponse> getDoctorPendingAppointments(Long userId) {
        Doctor doctor = doctorRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        List<Appointment> appointments = appointmentRepository
            .findByDoctor_DoctorIdAndStatus(doctor.getDoctorId(), AppointmentStatus.PENDING);
        
        return appointments.stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    @Transactional
    public AppointmentResponse confirmAppointment(Long appointmentId, Long userId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
            .orElseThrow(() -> new RuntimeException("Appointment not found"));
        
        Doctor doctor = doctorRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        if (!appointment.getDoctor().getDoctorId().equals(doctor.getDoctorId())) {
            throw new RuntimeException("Unauthorized: This appointment is not for you");
        }
        
        appointment.setStatus(AppointmentStatus.CONFIRMED);
        appointment = appointmentRepository.save(appointment);
        
        return convertToResponse(appointment);
    }
    
    @Transactional
    public AppointmentResponse rejectAppointment(Long appointmentId, Long userId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
            .orElseThrow(() -> new RuntimeException("Appointment not found"));
        
        Doctor doctor = doctorRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        if (!appointment.getDoctor().getDoctorId().equals(doctor.getDoctorId())) {
            throw new RuntimeException("Unauthorized");
        }
        
        appointment.setStatus(AppointmentStatus.CANCELLED);
        appointment = appointmentRepository.save(appointment);
        
        return convertToResponse(appointment);
    }
    
    public DashboardStatsDTO getPatientDashboardStats(Long userId) {
        Patient patient = patientRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        Long patientId = patient.getPatientId();
        
        Long total = appointmentRepository.countByPatient_PatientId(patientId);
        Long pending = appointmentRepository.countByPatient_PatientIdAndStatus(patientId, AppointmentStatus.PENDING);
        Long confirmed = appointmentRepository.countByPatient_PatientIdAndStatus(patientId, AppointmentStatus.CONFIRMED);
        Long completed = appointmentRepository.countByPatient_PatientIdAndStatus(patientId, AppointmentStatus.COMPLETED);
        Long cancelled = appointmentRepository.countByPatient_PatientIdAndStatus(patientId, AppointmentStatus.CANCELLED);
        
        return new DashboardStatsDTO(total, pending, confirmed, completed, cancelled);
    }
    
    public DashboardStatsDTO getDoctorDashboardStats(Long userId) {
        Doctor doctor = doctorRepository.findByUser_UserId(userId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        Long doctorId = doctor.getDoctorId();
        
        Long total = appointmentRepository.countByDoctor_DoctorId(doctorId);
        Long pending = appointmentRepository.countByDoctor_DoctorIdAndStatus(doctorId, AppointmentStatus.PENDING);
        Long confirmed = appointmentRepository.countByDoctor_DoctorIdAndStatus(doctorId, AppointmentStatus.CONFIRMED);
        Long completed = appointmentRepository.countByDoctor_DoctorIdAndStatus(doctorId, AppointmentStatus.COMPLETED);
        Long cancelled = appointmentRepository.countByDoctor_DoctorIdAndStatus(doctorId, AppointmentStatus.CANCELLED);
        
        return new DashboardStatsDTO(total, pending, confirmed, completed, cancelled);
    }
    
    public List<DoctorSummaryDTO> getAllAvailableDoctors() {
        List<Doctor> doctors = doctorRepository.findAll();
        
        return doctors.stream()
            .filter(Doctor::getIsAvailable)
            .map(doctor -> new DoctorSummaryDTO(
                doctor.getDoctorId(),
                doctor.getFirstName(),
                doctor.getLastName(),
                doctor.getSpecialization(),
                doctor.getQualification(),
                doctor.getExperienceYears(),
                doctor.getConsultationFee() != null ? doctor.getConsultationFee().doubleValue() : 0.0,
                doctor.getIsAvailable()
            ))
            .collect(Collectors.toList());
    }
    
    private AppointmentResponse convertToResponse(Appointment appointment) {
        DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        DateTimeFormatter timeFormatter = DateTimeFormatter.ofPattern("HH:mm");
        DateTimeFormatter datetimeFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        
        return new AppointmentResponse(
            appointment.getAppointmentId(),
            appointment.getPatient().getPatientId(),
            appointment.getPatient().getFirstName() + " " + appointment.getPatient().getLastName(),
            appointment.getDoctor().getDoctorId(),
            "Dr. " + appointment.getDoctor().getFirstName() + " " + appointment.getDoctor().getLastName(),
            appointment.getDoctor().getSpecialization(),
            appointment.getAppointmentDate().format(dateFormatter),
            appointment.getAppointmentTime().format(timeFormatter),
            appointment.getStatus().toString(),
            appointment.getReason(),
            appointment.getNotes(),
            appointment.getCreatedAt().format(datetimeFormatter)
        );
    }
}