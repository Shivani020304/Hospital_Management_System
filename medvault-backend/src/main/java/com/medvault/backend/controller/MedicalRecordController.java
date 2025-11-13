package com.medvault.backend.controller;

import com.medvault.backend.dto.MedicalRecordDTO;
import com.medvault.backend.service.MedicalRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/medical-records")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class MedicalRecordController {

    @Autowired
    private MedicalRecordService medicalRecordService;

    @GetMapping
    public ResponseEntity<?> getPatientRecords(
            @RequestHeader("User-Id") Long userId,
            @RequestParam(required = false) String recordType) {
        try {
            List<MedicalRecordDTO> records;
            if (recordType != null && !recordType.isEmpty()) {
                records = medicalRecordService.getPatientRecordsByType(userId, recordType);
            } else {
                records = medicalRecordService.getPatientRecords(userId);
            }
            return ResponseEntity.ok(records);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @GetMapping("/{recordId}")
    public ResponseEntity<?> getRecord(
            @RequestHeader("User-Id") Long userId,
            @PathVariable Long recordId) {
        try {
            MedicalRecordDTO record = medicalRecordService.getRecord(userId, recordId);
            return ResponseEntity.ok(record);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadRecord(
            @RequestHeader("User-Id") Long userId,
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("recordType") String recordType,
            @RequestParam("file") MultipartFile file) {
        try {
            MedicalRecordDTO record = medicalRecordService.uploadRecord(
                userId, title, description, recordType, file);
            return ResponseEntity.ok(record);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @DeleteMapping("/{recordId}")
    public ResponseEntity<?> deleteRecord(
            @RequestHeader("User-Id") Long userId,
            @PathVariable Long recordId) {
        try {
            medicalRecordService.deleteRecord(userId, recordId);
            return ResponseEntity.ok(new SuccessResponse("Record deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @GetMapping("/{recordId}/download")
    public ResponseEntity<?> downloadRecord(
            @RequestHeader("User-Id") Long userId,
            @PathVariable Long recordId) {
        try {
            byte[] fileData = medicalRecordService.downloadRecord(userId, recordId);
            MedicalRecordDTO record = medicalRecordService.getRecord(userId, recordId);

            return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=\"" + record.getFileName() + "\"")
                .header("Content-Type", "application/octet-stream")
                .body(fileData);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @GetMapping("/doctor/{recordId}")
    public ResponseEntity<?> getRecordForDoctor(
            @RequestHeader("User-Id") Long userId,
            @PathVariable Long recordId) {
        try {
            MedicalRecordDTO record = medicalRecordService.getRecordForDoctor(userId, recordId);
            return ResponseEntity.ok(record);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @GetMapping("/doctor/{recordId}/download")
    public ResponseEntity<?> downloadRecordForDoctor(
            @RequestHeader("User-Id") Long userId,
            @PathVariable Long recordId) {
        try {
            byte[] fileData = medicalRecordService.downloadRecordForDoctor(userId, recordId);
            MedicalRecordDTO record = medicalRecordService.getRecordForDoctor(userId, recordId);

            return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=\"" + record.getFileName() + "\"")
                .header("Content-Type", "application/octet-stream")
                .body(fileData);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ErrorResponse(e.getMessage()));
        }
    }

    @GetMapping("/doctor/find")
    public ResponseEntity<?> findRecordForDoctor(
            @RequestHeader("User-Id") Long userId,
            @RequestParam Long patientId,
            @RequestParam String title) {
        try {
            MedicalRecordDTO record = medicalRecordService.findRecordForDoctorByTitle(userId, patientId, title);
            return ResponseEntity.ok(record);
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
