package com.medvault.backend.controller;

import com.medvault.backend.dto.*;
import com.medvault.backend.service.DocumentPermissionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/permissions")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class DocumentPermissionController {

    @Autowired
    private DocumentPermissionService permissionService;

    @PostMapping("/grant")
    public ResponseEntity<?> grantPermission(
            @RequestHeader("User-Id") Long userId,
            @RequestBody PermissionRequestDTO request) {
        try {
            PermissionResponseDTO response = permissionService.grantPermission(userId, request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadDocument(
            @RequestHeader("User-Id") Long userId,
            @RequestParam("doctorId") Long doctorId,
            @RequestParam("documentName") String documentName,
            @RequestParam("accessLevel") String accessLevel,
            @RequestParam("expiryDate") String expiryDate,
            @RequestParam(value = "file", required = false) MultipartFile file) {
        try {
            PermissionRequestDTO request = new PermissionRequestDTO();
            request.setDoctorId(doctorId);
            request.setDocumentName(documentName);
            request.setAccessLevel(accessLevel);
            request.setExpiryDate(expiryDate);

            PermissionResponseDTO response = permissionService.grantPermission(userId, request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @GetMapping("/patient")
    public ResponseEntity<?> getPatientPermissions(
            @RequestHeader("User-Id") Long userId) {
        try {
            List<PermissionResponseDTO> permissions =
                permissionService.getPatientPermissions(userId);
            return ResponseEntity.ok(permissions);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @GetMapping("/doctor")
    public ResponseEntity<?> getDoctorPermissions(
            @RequestHeader("User-Id") Long userId) {
        try {
            List<PermissionResponseDTO> permissions =
                permissionService.getDoctorPermissions(userId);
            return ResponseEntity.ok(permissions);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @PutMapping("/{id}/revoke")
    public ResponseEntity<?> revokePermission(
            @PathVariable Long id,
            @RequestHeader("User-Id") Long userId) {
        try {
            permissionService.revokePermission(id, userId);
            return ResponseEntity.ok(new SuccessResponse("Permission revoked successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @PutMapping("/{id}/update")
    public ResponseEntity<?> updatePermission(
            @PathVariable Long id,
            @RequestHeader("User-Id") Long userId,
            @RequestBody PermissionUpdateDTO update) {
        try {
            PermissionResponseDTO response =
                permissionService.updatePermission(id, userId, update);
            return ResponseEntity.ok(response);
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

    static class SuccessResponse {
        private String message;

        public SuccessResponse(String message) {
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
