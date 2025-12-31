package com.cgg.workflow.controller;

import com.cgg.workflow.dto.RoleHierarchyRequest;
import com.cgg.workflow.dto.RoleHierarchyResponse;
import com.cgg.workflow.service.RoleHierarchyService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/role-hierarchy")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class RoleHierarchyController {

    private final RoleHierarchyService hierarchyService;

    /**
     * Save/replace hierarchy for a service.
     * Body: { "serviceId": 1, "roleIds": [5,3,2,1] }
     * roleIds[0] -> level 1 (lowest)
     */
    @PostMapping
    public ResponseEntity<List<RoleHierarchyResponse>> saveHierarchy(@RequestBody RoleHierarchyRequest request) {
        return ResponseEntity.ok(hierarchyService.saveHierarchy(request));
    }

    /**
     * Get hierarchy for a service (ordered low -> high)
     */
    @GetMapping("/service/{serviceId}")
    public ResponseEntity<List<RoleHierarchyResponse>> getHierarchy(@PathVariable Long serviceId) {
        return ResponseEntity.ok(hierarchyService.getHierarchyForService(serviceId));
    }

    /**
     * Delete/clear hierarchy for a service
     */
    @DeleteMapping("/service/{serviceId}")
    public ResponseEntity<Void> deleteHierarchy(@PathVariable Long serviceId) {
        hierarchyService.deleteHierarchyForService(serviceId);
        return ResponseEntity.noContent().build();
    }
}
