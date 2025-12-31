package com.cgg.workflow.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ServiceResponsetwo {
    private Long serviceId;
    private String serviceName;
    private String serviceUrl;
}
