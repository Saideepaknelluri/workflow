package com.cgg.workflow.dto;

import lombok.Data;

@Data
public class TaskActionRequest {
    private String action; // APPROVED or REJECTED
    private String comment;
    private Long performedByUserId;
}

