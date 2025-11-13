package com.medvault.backend.controller;

import com.medvault.backend.dto.*;
import com.medvault.backend.service.EmergencyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/emergency")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class EmergencyController {
    
    @Autowired
    private EmergencyService emergencyService;
    
    @PostMapping("/create")
    public ResponseEntity<?> createEmergencyRequest(
            @RequestHeader("User-Id") Long userId,
            @RequestBody EmergencyRequestDTO request) {
        try {
            EmergencyResponseDTO response = emergencyService.createEmergencyRequest(userId, request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }
    
    @GetMapping("/patient/{userId}")
    public ResponseEntity<?> getPatientEmergencyRequests(
            @PathVariable Long userId) {
        try {
            List<EmergencyResponseDTO> requests = 
                emergencyService.getPatientEmergencyRequests(userId);
            return ResponseEntity.ok(requests);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }
    
    @GetMapping("/doctor/pending")
    public ResponseEntity<?> getDoctorPendingEmergencies(
            @RequestHeader("User-Id") Long userId) {
        try {
            List<EmergencyResponseDTO> requests = 
                emergencyService.getDoctorPendingEmergencies(userId);
            return ResponseEntity.ok(requests);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }
    
    @PutMapping("/{id}/respond")
    public ResponseEntity<?> respondToEmergency(
            @PathVariable Long id,
            @RequestHeader("User-Id") Long userId,
            @RequestBody EmergencyResponseRequest response) {
        try {
            EmergencyResponseDTO result =
                emergencyService.respondToEmergency(id, userId, response);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @PutMapping("/cancel/{id}")
    public ResponseEntity<?> cancelEmergencyRequest(
            @PathVariable Long id,
            @RequestHeader("User-Id") Long userId) {
        try {
            EmergencyResponseDTO result =
                emergencyService.cancelEmergencyRequest(id, userId);
            return ResponseEntity.ok(result);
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