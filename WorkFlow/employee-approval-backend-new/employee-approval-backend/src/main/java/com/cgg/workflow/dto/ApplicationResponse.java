package com.cgg.workflow.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ApplicationResponse {

    private Long applicationId;
    private Long userId;
    private Long serviceId;

    // 🔥 ADD THIS
    private String referenceNo;

    private String status;
    private Integer currentLevel;

    // dynamic JSON data
    private Object data;
}
