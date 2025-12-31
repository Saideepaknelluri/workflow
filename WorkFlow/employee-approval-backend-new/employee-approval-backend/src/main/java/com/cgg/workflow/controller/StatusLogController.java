package com.cgg.workflow.controller;

import com.cgg.workflow.dto.ApplicationStatusLogResponse;
import com.cgg.workflow.entity.ApplicationStatusLog;
import com.cgg.workflow.repository.ApplicationStatusLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/applications/{applicationId}/status-log")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class StatusLogController {

    private final ApplicationStatusLogRepository logRepository;

    @GetMapping
    public ResponseEntity<List<ApplicationStatusLogResponse>> getLogs(@PathVariable Long applicationId) {
        List<ApplicationStatusLog> list = logRepository.findByApplication_IdOrderByCreatedAtAsc(applicationId);
        List<ApplicationStatusLogResponse> res = list.stream().map(l ->
                ApplicationStatusLogResponse.builder()
                        .id(l.getId())
                        .applicationId(l.getApplication().getId())
                        .actorUserId(l.getActorUser() == null ? null : l.getActorUser().getId())
                        .actorRoleId(l.getActorRole() == null ? null : l.getActorRole().getId())
                        .action(l.getAction())
                        .comment(l.getComment())
                        .createdAt(l.getCreatedAt())
                        .build()
        ).collect(Collectors.toList());
        return ResponseEntity.ok(res);
    }
}
