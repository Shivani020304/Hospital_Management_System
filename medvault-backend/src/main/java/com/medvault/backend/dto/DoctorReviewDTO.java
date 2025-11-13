package com.medvault.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DoctorReviewDTO {
    private Long id;
    private Long appointmentId;
    private Long patientId;
    private String patientName;
    private Integer rating;
    private String comment;
    private LocalDateTime createdAt;
}
