package com.cgg.workflow.dto;

import lombok.Data;

import java.util.List;

@Data
public class RoleServiceMappingRequest {
    private Long roleId;
    private List<Long> serviceIds; // list of serviceIds to map to role
    // if serviceIds is empty list -> clear mappings for that role
}
