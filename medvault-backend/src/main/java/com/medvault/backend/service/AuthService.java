package com.medvault.backend.service;
import com.medvault.backend.model.*;
import com.medvault.backend.dto.*;
import com.medvault.backend.*;
import com.medvault.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Service
public class AuthService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PatientRepository patientRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Transactional
    public UserDTO register(RegisterRequest request) {
        // Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        
        // Create user account
        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(User.Role.valueOf(request.getRole()));
        user.setIsActive(true);
        
        // Save user
        user = userRepository.save(user);
        
        // Create role-specific profile
        if (user.getRole() == User.Role.PATIENT) {
            Patient patient = new Patient();
            patient.setUser(user);
            patient.setFirstName(request.getFirstName());
            patient.setLastName(request.getLastName());
            patient.setPhone(request.getPhone());
            
            // Set patient-specific fields
            if (request.getDateOfBirth() != null && !request.getDateOfBirth().isEmpty()) {
                DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
                patient.setDateOfBirth(LocalDate.parse(request.getDateOfBirth(), formatter));
            }
            
            if (request.getGender() != null && !request.getGender().isEmpty()) {
                patient.setGender(Patient.Gender.valueOf(request.getGender()));
            }
            
            patient.setAddress(request.getAddress());
            patient.setBloodGroup(request.getBloodGroup());
            patient.setEmergencyContactName(request.getEmergencyContactName());
            patient.setEmergencyContactPhone(request.getEmergencyContactPhone());
            
            patientRepository.save(patient);
            
        } else if (user.getRole() == User.Role.DOCTOR) {
            // Check if license number already exists
            if (request.getLicenseNumber() != null && 
                doctorRepository.existsByLicenseNumber(request.getLicenseNumber())) {
                throw new RuntimeException("License number already registered");
            }
            
            Doctor doctor = new Doctor();
            doctor.setUser(user);
            doctor.setFirstName(request.getFirstName());
            doctor.setLastName(request.getLastName());
            doctor.setPhone(request.getPhone());
            
            // Set doctor-specific fields
            doctor.setSpecialization(request.getSpecialization());
            doctor.setQualification(request.getQualification());
            doctor.setLicenseNumber(request.getLicenseNumber());
            
            if (request.getExperienceYears() != null) {
                doctor.setExperienceYears(request.getExperienceYears());
            } else {
                doctor.setExperienceYears(0);
            }
            
            if (request.getConsultationFee() != null) {
                doctor.setConsultationFee(BigDecimal.valueOf(request.getConsultationFee()));
            } else {
                doctor.setConsultationFee(BigDecimal.ZERO);
            }
            
            doctor.setBio(request.getBio());
            doctor.setIsAvailable(true);
            
            doctorRepository.save(doctor);
        }
        
        // Convert to DTO and return
        return convertToDTO(user, request.getFirstName(), request.getLastName(), request.getPhone());
    }
    
    // Keep existing login method unchanged
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new RuntimeException("Invalid email or password"));
        
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }
        
        if (!user.getIsActive()) {
            throw new RuntimeException("Account is disabled");
        }
        
        String token = "Bearer-" + user.getUserId();
        
        String firstName = "";
        String lastName = "";
        String phone = "";
        
        if (user.getRole() == User.Role.PATIENT) {
            Patient patient = patientRepository.findByUser_UserId(user.getUserId())
                .orElse(null);
            if (patient != null) {
                firstName = patient.getFirstName();
                lastName = patient.getLastName();
                phone = patient.getPhone();
            }
        } else if (user.getRole() == User.Role.DOCTOR) {
            Doctor doctor = doctorRepository.findByUser_UserId(user.getUserId())
                .orElse(null);
            if (doctor != null) {
                firstName = doctor.getFirstName();
                lastName = doctor.getLastName();
                phone = doctor.getPhone();
            }
        }
        
        UserDTO userDTO = convertToDTO(user, firstName, lastName, phone);
        return new AuthResponse(token, userDTO);
    }
    
    private UserDTO convertToDTO(User user, String firstName, String lastName, String phone) {
        return new UserDTO(
            user.getUserId(),
            user.getEmail(),
            user.getRole(),
            firstName,
            lastName,
            phone
        );
    }
}