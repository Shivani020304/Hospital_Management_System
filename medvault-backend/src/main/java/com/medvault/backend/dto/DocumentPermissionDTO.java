package com.medvault.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DocumentPermissionDTO {
    private Long doctorId;
    private String documentName;
    private Boolean accessGranted;
}