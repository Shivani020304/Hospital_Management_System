package com.medvault.backend.dto;

import lombok.Data;

@Data
public class AppointmentRequest {
    private Long doctorId;           // Which doctor patient wants to see
    private String appointmentDate;   // Date in format: YYYY-MM-DD
    private String appointmentTime;   // Time in format: HH:MM
    private String reason;            // Why patient needs appointment
    private String notes;             // Additional notes from patient
}