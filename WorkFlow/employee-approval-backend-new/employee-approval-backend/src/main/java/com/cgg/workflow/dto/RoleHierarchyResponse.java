package com.cgg.workflow.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class RoleHierarchyResponse {
    private Long hierarchyId;
    private Long serviceId;
    private String serviceName;
    private Integer levelNo;
    private Long roleId;
    private String roleName;
}
