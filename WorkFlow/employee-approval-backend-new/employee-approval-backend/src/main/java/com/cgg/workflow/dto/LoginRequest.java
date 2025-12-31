package com.cgg.workflow.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String roleName;
    private String username;
    private String password;
}
