package com.cgg.workflow.dto;

import lombok.Builder;
import lombok.Data;

import java.time.OffsetDateTime;

@Data
@Builder
public class ApplicationStatusLogResponse {
    private Long id;
    private Long applicationId;
    private Long actorUserId;
    private Long actorRoleId;
    private String action;
    private String comment;
    private OffsetDateTime createdAt;
}
