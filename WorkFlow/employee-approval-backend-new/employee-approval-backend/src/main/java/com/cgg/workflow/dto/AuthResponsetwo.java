package com.cgg.workflow.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class AuthResponsetwo {
    private Long userId;
    private Long roleId;
    private String roleName;
    private String username;
    private List<ServiceResponsetwo> services;
}
