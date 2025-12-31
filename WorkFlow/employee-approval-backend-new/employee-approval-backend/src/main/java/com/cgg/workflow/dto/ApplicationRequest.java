package com.cgg.workflow.dto;

import lombok.Data;

/**
 * Request DTO for submitting an application
 */
@Data
public class ApplicationRequest {

    // 🔥 user_master.user_id
    private Long userId;

    // 🔥 service_master.service_id
    private Long serviceId;

    // Optional reference number (can be null)
    private String referenceNo;

    // Dynamic form data (stored as JSON)
    private Object data;
}
