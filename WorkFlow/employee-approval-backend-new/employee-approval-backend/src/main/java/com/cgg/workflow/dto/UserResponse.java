package com.cgg.workflow.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserResponse {

    private Long userId;
    private String username;
    private Long roleId;
    private String roleName;
    private Boolean active;
}
