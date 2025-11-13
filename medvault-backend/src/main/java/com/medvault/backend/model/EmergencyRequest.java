package com.medvault.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "emergency_requests")
@Data
public class EmergencyRequest {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long emergencyId;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private UrgencyLevel urgencyLevel;
    
    @Column(nullable = false, columnDefinition = "TEXT")
    private String symptoms;
    
    @Column(nullable = false)
    private String location;
    
    @Column(nullable = false)
    private String contactNumber;
    
    @Column(columnDefinition = "TEXT")
    private String additionalInfo;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RequestStatus status = RequestStatus.PENDING;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "responded_by")
    private Doctor respondedBy;
    
    @Column(columnDefinition = "TEXT")
    private String responseMessage;
    
    @Column
    private LocalDateTime respondedAt;
    
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
    public enum UrgencyLevel {
        LOW, MEDIUM, HIGH, CRITICAL
    }
    
    public enum RequestStatus {
        PENDING, ACCEPTED, RESPONDED, COMPLETED, CANCELLED
    }
}