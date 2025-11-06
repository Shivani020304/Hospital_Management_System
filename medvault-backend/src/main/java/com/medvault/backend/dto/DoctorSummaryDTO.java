package com.medvault.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DoctorSummaryDTO {
    private Long doctorId;
    private String firstName;
    private String lastName;
    private String specialization;
    private String qualification;
    private Integer experienceYears;
    private Double consultationFee;
    private Boolean isAvailable;
}