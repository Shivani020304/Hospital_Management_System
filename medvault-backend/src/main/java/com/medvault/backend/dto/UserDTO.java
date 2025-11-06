package com.medvault.backend.dto;

import com.medvault.backend.model.User.Role;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {
    private Long userId;
    private String email;
    private Role role;
    private String firstName;
    private String lastName;
    private String phone;
}