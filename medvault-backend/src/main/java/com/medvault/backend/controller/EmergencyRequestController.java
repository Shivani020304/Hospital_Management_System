// package com.medvault.backend.controller;

// import com.medvault.backend.dto.EmergencyRequestDTO;
// import com.medvault.backend.model.EmergencyRequest;
// import com.medvault.backend.model.EmergencyRequest.EmergencyStatus;
// import com.medvault.backend.service.EmergencyRequestService;
// import lombok.RequiredArgsConstructor;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;
// import java.util.List;

// @RestController
// @RequestMapping("/api/emergency")
// @CrossOrigin(origins = "http://localhost:5173")
// @RequiredArgsConstructor
// public class EmergencyRequestController {
    
//     private final EmergencyRequestService emergencyRequestService;
    
//     @PostMapping("/create")
//     public ResponseEntity<?> createEmergencyRequest(
//             @RequestHeader("User-Id") Long patientId,
//             @RequestBody EmergencyRequestDTO dto) {
//         try {
//             EmergencyRequest request = emergencyRequestService.createEmergencyRequest(patientId, dto);
//             return ResponseEntity.status(HttpStatus.CREATED).body(request);
//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body(e.getMessage());
//         }
//     }
    
//     @GetMapping("/patient/{patientId}")
//     public ResponseEntity<List<EmergencyRequest>> getPatientEmergencyRequests(@PathVariable Long patientId) {
//         List<EmergencyRequest> requests = emergencyRequestService.getPatientEmergencyRequests(patientId);
//         return ResponseEntity.ok(requests);
//     }
    
//     @GetMapping("/all")
//     public ResponseEntity<List<EmergencyRequest>> getAllEmergencyRequests() {
//         List<EmergencyRequest> requests = emergencyRequestService.getAllEmergencyRequests();
//         return ResponseEntity.ok(requests);
//     }
    
//     @PutMapping("/{id}/status")
//     public ResponseEntity<?> updateEmergencyStatus(
//             @PathVariable Long id,
//             @RequestParam EmergencyStatus status) {
//         try {
//             EmergencyRequest request = emergencyRequestService.updateStatus(id, status);
//             return ResponseEntity.ok(request);
//         } catch (RuntimeException e) {
//             return ResponseEntity.badRequest().body(e.getMessage());
//         }
//     }
    
//     @DeleteMapping("/{id}")
//     public ResponseEntity<String> deleteEmergencyRequest(@PathVariable Long id) {
//         emergencyRequestService.deleteEmergencyRequest(id);
//         return ResponseEntity.ok("Emergency request deleted successfully");
//     }
// }