package com.medvault.backend.controller;

import com.medvault.backend.dto.*;
import com.medvault.backend.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class AppointmentController {
    
    @Autowired
    private AppointmentService appointmentService;
    
    @PostMapping("/book")
    public ResponseEntity<?> bookAppointment(
            @RequestHeader("User-Id") Long userId,
            @RequestBody AppointmentRequest request) {
        try {
            AppointmentResponse response = appointmentService.bookAppointment(userId, request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }
    
    @GetMapping("/patient")
    public ResponseEntity<?> getPatientAppointments(
            @RequestHeader("User-Id") Long userId) {
        try {
            List<AppointmentResponse> appointments =
                appointmentService.getPatientAppointments(userId);
            return ResponseEntity.ok(appointments);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @GetMapping("/patient/completed")
    public ResponseEntity<?> getPatientCompletedAppointments(
            @RequestHeader("User-Id") Long userId) {
        try {
            List<AppointmentResponse> appointments =
                appointmentService.getPatientCompletedAppointments(userId);
            return ResponseEntity.ok(appointments);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }
    
    @GetMapping("/doctor")
    public ResponseEntity<?> getDoctorAppointments(
            @RequestHeader("User-Id") Long userId) {
        try {
            List<AppointmentResponse> appointments = 
                appointmentService.getDoctorAppointments(userId);
            return ResponseEntity.ok(appointments);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }
    
    @GetMapping("/doctor/pending")
    public ResponseEntity<?> getDoctorPendingAppointments(
            @RequestHeader("User-Id") Long userId) {
        try {
            List<AppointmentResponse> appointments = 
                appointmentService.getDoctorPendingAppointments(userId);
            return ResponseEntity.ok(appointments);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }
    
    @PutMapping("/{id}/confirm")
    public ResponseEntity<?> confirmAppointment(
            @PathVariable Long id,
            @RequestHeader("User-Id") Long userId) {
        try {
            AppointmentResponse response = 
                appointmentService.confirmAppointment(id, userId);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }
    
    @PutMapping("/{id}/reject")
    public ResponseEntity<?> rejectAppointment(
            @PathVariable Long id,
            @RequestHeader("User-Id") Long userId) {
        try {
            AppointmentResponse response = 
                appointmentService.rejectAppointment(id, userId);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }
    
    @GetMapping("/patient/stats")
    public ResponseEntity<?> getPatientStats(
            @RequestHeader("User-Id") Long userId) {
        try {
            DashboardStatsDTO stats = 
                appointmentService.getPatientDashboardStats(userId);
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }
    
    @GetMapping("/doctor/stats")
    public ResponseEntity<?> getDoctorStats(
            @RequestHeader("User-Id") Long userId) {
        try {
            DashboardStatsDTO stats = 
                appointmentService.getDoctorDashboardStats(userId);
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }
    
    @GetMapping("/doctors")
    public ResponseEntity<?> getAllDoctors() {
        try {
            List<DoctorSummaryDTO> doctors = 
                appointmentService.getAllAvailableDoctors();
            return ResponseEntity.ok(doctors);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }
    
    static class ErrorResponse {
        private String message;
        
        public ErrorResponse(String message) {
            this.message = message;
        }
        
        public String getMessage() {
            return message;
        }
        
        public void setMessage(String message) {
            this.message = message;
        }
    }
}