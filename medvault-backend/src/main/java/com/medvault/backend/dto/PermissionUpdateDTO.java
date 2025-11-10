// PermissionUpdateDTO.java
package com.medvault.backend.dto;

import lombok.Data;

@Data
public class PermissionUpdateDTO {
    private String accessLevel;
    private String expiryDate;
}
