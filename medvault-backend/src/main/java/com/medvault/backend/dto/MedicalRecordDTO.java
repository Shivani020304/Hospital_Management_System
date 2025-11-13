package com.medvault.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MedicalRecordDTO {
    private Long recordId;
    private Long patientId;
    private String title;
    private String description;
    private String recordType;
    private String fileName;
    private String filePath;
    private String fileUrl;
    private Long fileSize;
    private String createdAt;
    private String updatedAt;
}
