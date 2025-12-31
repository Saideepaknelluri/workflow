package com.cgg.workflow.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ServiceResponse {
    private Long serviceId;
    private String serviceName;
    private String serviceUrl;
    private Boolean active;
    private String createdIp;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
