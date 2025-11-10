package com.medvault.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmergencyResponseDTO {
    private Long emergencyId;
    private Long patientId;
    private String patientName;
    private String urgencyLevel;
    private String symptoms;
    private String location;
    private String contactNumber;
    private String additionalInfo;
    private String status;
    private String respondedByName;
    private String responseMessage;
    private String createdAt;
    private String respondedAt;
}