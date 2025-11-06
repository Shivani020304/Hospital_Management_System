package com.medvault.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AppointmentDTO {
    
    private Long appointmentId;
    private Long patientId;
    private String patientName;  // Patient's full name
    private Long doctorId;
    private String doctorName;  // Doctor's full name
    private String doctorSpecialization;
    private String appointmentDate;
    private String appointmentTime;
    private String status;  // PENDING, CONFIRMED, CANCELLED, COMPLETED
    private String reason;
    private String notes;
    private String createdAt;
}