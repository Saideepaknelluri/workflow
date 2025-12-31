package com.cgg.workflow.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuthResponse {
    private Long userId;         // user_master.user_id or normal_users.normal_user_id
    private String username;
    private String role;         // role name (ADMIN, HR, EMPLOYEE, etc.)
    private String type;         // "ADMIN" or "NORMAL"
    // optional token placeholder (if later you add JWT)
    private String token;
}

