package com.cgg.workflow.dto;

import lombok.Data;

import java.util.List;

@Data
public class RoleHierarchyRequest {
    private Long serviceId;
    // ordered list of roleIds; index 0 -> level 1 (lowest)
    // size = number of levels
    private List<Long> roleIds;
}
