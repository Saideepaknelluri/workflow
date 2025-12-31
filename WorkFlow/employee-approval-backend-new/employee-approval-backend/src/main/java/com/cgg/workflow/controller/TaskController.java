package com.cgg.workflow.controller;

import com.cgg.workflow.dto.TaskActionRequest;
import com.cgg.workflow.dto.TaskResponse;
import com.cgg.workflow.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TaskController {

    private final TaskService taskService;

    /**
     * Return pending tasks for a role (roleId provided).
     * GET /api/tasks/role/{roleId}/pending
     */
    @GetMapping("/role/{roleId}/pending")
    public ResponseEntity<List<TaskResponse>> getPendingForRole(@PathVariable Long roleId) {
        List<TaskResponse> tasks = taskService.getPendingTasksForRoleResponses(roleId);
        return ResponseEntity.ok(tasks);
    }

    /**
     * Return tasks for an application
     * GET /api/tasks/application/{applicationId}
     */
    @GetMapping("/application/{applicationId}")
    public ResponseEntity<List<TaskResponse>> getTasksForApplication(@PathVariable Long applicationId) {
        return ResponseEntity.ok(taskService.getTasksForApplicationResponses(applicationId));
    }

    /**
     * Perform action on task: APPROVED or REJECTED
     * Body: { "action": "APPROVED", "comment": "Looks good", "performedByUserId": 12 }
     */
    @PostMapping("/{taskId}/action")
    public ResponseEntity<Void> performAction(@PathVariable Long taskId, @RequestBody TaskActionRequest req) {
        taskService.performTaskAction(taskId, req.getAction(), req.getPerformedByUserId(), req.getComment());
        return ResponseEntity.ok().build();
    }
}
