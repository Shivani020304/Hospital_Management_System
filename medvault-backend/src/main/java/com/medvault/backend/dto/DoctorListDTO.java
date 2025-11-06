package com.medvault.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DoctorListDTO {
    
    private Long doctorId;
    private String name;  // Full name
    private String specialization;
    private String qualification;
    private Integer experienceYears;
    private Double consultationFee;
    private Boolean isAvailable;
    private String profilePicture;
}