package com.cgg.workflow.dto;

import lombok.Data;

/**
 * Used when admin creates a user (user_master).
 *
 * Example bodies:
 *
 * 1) Create an internal user (HR):
 * {
 *   "roleId": 3,
 *   "username": "hr_user",
 *   "password": "Hr@123"
 * }
 *
 * 2) Create employee (EMP) linked to an existing normal_user (preferred):
 * {
 *   "roleId": 4,
 *   "username": "emp_raj",
 *   "password": "Emp@123",
 *   "normalUserId": 10
 * }
 *
 * NOTE: For role EMP, it's recommended to supply normalUserId (existing NormalUser),
 * otherwise the service will create a minimal NormalUser automatically if you allow it.
 */
@Data
public class UserRequest {
   // private String email;
    private Long roleId;      // FK to role_master.role_id
    private String username;
    private String password;  // plain text from UI
    private Long normalUserId; // optional: link this UserEntity to an existing NormalUser
}
