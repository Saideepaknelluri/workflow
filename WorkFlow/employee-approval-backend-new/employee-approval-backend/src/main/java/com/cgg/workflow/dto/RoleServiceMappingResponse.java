package com.cgg.workflow.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class RoleServiceMappingResponse {
    private Long mappingId;
    private Long roleId;
    private String roleName;
    private Long serviceId;
    private String serviceName;
    private String serviceUrl;
}
