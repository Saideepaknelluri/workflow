package com.cgg.workflow.dto;

import lombok.Builder;
import lombok.Data;

import java.time.OffsetDateTime;

@Data
@Builder
public class NormalUserResponse {
    private Long normalUserId;
    private String username;
    private String email;
    private String phone;
    private Boolean active;
    private OffsetDateTime createdAt;
}
