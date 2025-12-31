package com.cgg.workflow.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class TaskResponse {
    private Long taskId;
    private Long applicationId;
    private Long assignedRoleId;
    private Integer levelNo;
    private Boolean completed;
}
