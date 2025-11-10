// DocumentPermission.java Model
package com.medvault.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "document_permissions")
@Data
public class DocumentPermission {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long permissionId;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "doctor_id", nullable = false)
    private Doctor doctor;
    
    @Column(nullable = false)
    private String documentName;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AccessLevel accessLevel;
    
    @Column(nullable = false)
    private LocalDate expiryDate;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PermissionStatus status = PermissionStatus.ACTIVE;
    
    @Column(nullable = false, updatable = false)
    private LocalDateTime grantedAt = LocalDateTime.now();
    
    @Column
    private LocalDateTime revokedAt;
    
    @PreUpdate
    public void checkExpiry() {
        if (LocalDate.now().isAfter(expiryDate) && status == PermissionStatus.ACTIVE) {
            status = PermissionStatus.EXPIRED;
        }
    }
    
    public enum AccessLevel {
        VIEW, EDIT, FULL
    }
    
    public enum PermissionStatus {
        ACTIVE, EXPIRED, REVOKED
    }
}
