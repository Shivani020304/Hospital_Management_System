// package com.medvault.backend;
// import jakarta.persistence.*;
// import lombok.AllArgsConstructor;
// import lombok.Data;
// import lombok.NoArgsConstructor;
// import java.time.LocalDate;

// @Entity
// @Table(name = "patients")
// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// public class Patient {
    
//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long patientId;
    
//     @OneToOne
//     @JoinColumn(name = "user_id", nullable = false, unique = true)
//     private User user;
    
//     @Column(nullable = false)
//     private String firstName;
    
//     @Column(nullable = false)
//     private String lastName;
    
//     @Column(nullable = false)
//     private LocalDate dateOfBirth;
    
//     @Enumerated(EnumType.STRING)
//     @Column(nullable = false)
//     private Gender gender;
    
//     private String phone;
    
//     @Column(columnDefinition = "TEXT")
//     private String address;
    
//     private String bloodGroup;
    
//     private String emergencyContactName;
    
//     private String emergencyContactPhone;
    
//     private String profilePicture;
    
//     public enum Gender {
//         MALE, FEMALE, OTHER
//     }
// }

package com.medvault.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "patients")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Patient {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long patientId;
    
    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;
    
    @Column(nullable = false)
    private String firstName;
    
    @Column(nullable = false)
    private String lastName;
    
    @Column(nullable = false)
    private LocalDate dateOfBirth;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Gender gender;
    
    private String phone;
    
    @Column(columnDefinition = "TEXT")
    private String address;
    
    private String bloodGroup;
    
    private String emergencyContactName;
    
    private String emergencyContactPhone;
    
    private String profilePicture;
    
    public enum Gender {
        MALE, FEMALE, OTHER
    }
}