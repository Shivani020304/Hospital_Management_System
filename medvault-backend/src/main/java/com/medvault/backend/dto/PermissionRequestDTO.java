package com.medvault.backend.dto;

import lombok.Data;

@Data
public class PermissionRequestDTO {
    private Long doctorId;
    private String documentName;
    private String accessLevel;  // VIEW, EDIT, FULL
    private String expiryDate;   // yyyy-MM-dd
}
