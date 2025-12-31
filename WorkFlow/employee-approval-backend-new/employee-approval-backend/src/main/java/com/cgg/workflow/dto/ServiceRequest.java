package com.cgg.workflow.dto;

import lombok.Data;

@Data
public class ServiceRequest {
    private String serviceName;
    private String serviceUrl;
    private Boolean active; // optional, default true if null
}
