package com.medvault.backend.dto;

import lombok.Data;

@Data
public class EmergencyRequestDTO {
    private String urgencyLevel;  // LOW, MEDIUM, HIGH, CRITICAL
    private String symptoms;
    private String location;
    private String contactNumber;
    private String additionalInfo;
}
