package com.cgg.workflow.dto;

import lombok.Data;

@Data
public class RoleRequest {
    private String roleName;
    private String password; // optional, can be null
}
