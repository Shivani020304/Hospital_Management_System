// package com.medvault.backend;

// import jakarta.persistence.*;
// import lombok.AllArgsConstructor;
// import lombok.Data;
// import lombok.NoArgsConstructor;
// import java.math.BigDecimal;

// @Entity
// @Table(name = "doctors")
// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// public class Doctor {
    
//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long doctorId;
    
//     @OneToOne
//     @JoinColumn(name = "user_id", nullable = false, unique = true)
//     private User user;
    
//     @Column(nullable = false)
//     private String firstName;
    
//     @Column(nullable = false)
//     private String lastName;
    
//     @Column(nullable = false)
//     private String specialization;
    
//     @Column(nullable = false)
//     private String qualification;
    
//     @Column(nullable = false, unique = true)
//     private String licenseNumber;
    
//     private String phone;
    
//     @Column(precision = 10, scale = 2)
//     private BigDecimal consultationFee = BigDecimal.ZERO;
    
//     private Integer experienceYears = 0;
    
//     @Column(columnDefinition = "TEXT")
//     private String bio;
    
//     private String profilePicture;
    
//     @Column(nullable = false)
//     private Boolean isAvailable = true;
// }

package com.medvault.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Entity
@Table(name = "doctors")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Doctor {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long doctorId;
    
    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;
    
    @Column(nullable = false)
    private String firstName;
    
    @Column(nullable = false)
    private String lastName;
    
    @Column(nullable = false)
    private String specialization;
    
    @Column(nullable = false)
    private String qualification;
    
    @Column(nullable = false, unique = true)
    private String licenseNumber;
    
    private String phone;
    
    @Column(precision = 10, scale = 2)
    private BigDecimal consultationFee = BigDecimal.ZERO;
    
    private Integer experienceYears = 0;
    
    @Column(columnDefinition = "TEXT")
    private String bio;
    
    private String profilePicture;
    
    @Column(nullable = false)
    private Boolean isAvailable = true;
}