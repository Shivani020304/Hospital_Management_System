package com.medvault.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDTO {
    private Long totalAppointments;      // Total appointments user has
    private Long pendingAppointments;    // Waiting for approval
    private Long confirmedAppointments;  // Approved appointments
    private Long completedAppointments;  // Past consultations
    private Long cancelledAppointments;  // Rejected/Cancelled
}