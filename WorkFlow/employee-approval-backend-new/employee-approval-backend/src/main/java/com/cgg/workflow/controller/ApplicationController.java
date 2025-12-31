package com.cgg.workflow.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cgg.workflow.dto.ApplicationRequest;
import com.cgg.workflow.dto.ApplicationResponse;
import com.cgg.workflow.dto.ApplicationResubmitRequest;
import com.cgg.workflow.service.ApplicationService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ApplicationController {

    private final ApplicationService applicationService;

    /**
     * Submit an application
     * POST /api/applications
     */
    @PostMapping
    public ResponseEntity<ApplicationResponse> submit(
            @RequestBody ApplicationRequest req) {

        return ResponseEntity.ok(
                applicationService.submitApplication(req)
        );
    }

    /**
     * Get applications of logged-in employee
     * GET /api/applications/user/{userId}
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ApplicationResponse>> listByUser(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                applicationService.getByUserResponses(userId)
        );
    }

    /**
     * Get single application by id
     * GET /api/applications/{applicationId}
     */
    @GetMapping("/{applicationId}")
    public ResponseEntity<ApplicationResponse> getById(
            @PathVariable Long applicationId) {

        return ResponseEntity.ok(
                applicationService.getByIdResponse(applicationId)
        );
    }

    /**
     * Resubmit rejected application
     * PUT /api/applications/{applicationId}/resubmit
     */
    @PutMapping("/{applicationId}/resubmit")
    public ResponseEntity<ApplicationResponse> resubmit(
            @PathVariable Long applicationId,
            @RequestBody ApplicationResubmitRequest req) {

        return ResponseEntity.ok(
                applicationService.resubmitApplication(applicationId, req)
        );
    }
}
