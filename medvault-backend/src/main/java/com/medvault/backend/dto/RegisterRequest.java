package com.medvault.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterRequest {
    
    // Common fields for all users
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;
    
    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;
    
    @NotBlank(message = "Role is required")
    private String role;
    
    @NotBlank(message = "First name is required")
    private String firstName;
    
    @NotBlank(message = "Last name is required")
    private String lastName;
    
    @NotBlank(message = "Phone is required")
    private String phone;
    
    // Patient-specific fields
    private String dateOfBirth;  // Format: YYYY-MM-DD
    private String gender;  // MALE, FEMALE, OTHER
    private String address;
    private String bloodGroup;  // A+, B+, AB+, O+, A-, B-, AB-, O-
    private String emergencyContactName;
    private String emergencyContactPhone;
    
    // Doctor-specific fields
    private String specialization;
    private String qualification;
    private String licenseNumber;
    private Integer experienceYears;
    private String bio;
    private Double consultationFee;
}