package com.cgg.workflow.controller;

import com.cgg.workflow.dto.RoleServiceMappingRequest;
import com.cgg.workflow.dto.RoleServiceMappingResponse;
import com.cgg.workflow.service.RoleServiceMappingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/role-service-mapping")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class RoleServiceMappingController {

    private final RoleServiceMappingService mappingService;

    /**
     * Replace mappings for a role.
     * Body: { "roleId": 2, "serviceIds": [1,2,5] }
     * If serviceIds is [] -> clears mappings for that role.
     */
    @PostMapping
    public ResponseEntity<List<RoleServiceMappingResponse>> mapRoleToServices(
            @RequestBody RoleServiceMappingRequest request) {
        List<RoleServiceMappingResponse> res = mappingService.mapRoleToServices(request);
        return ResponseEntity.ok(res);
    }

    /**
     * Get mappings for a role
     */
    @GetMapping("/role/{roleId}")
    public ResponseEntity<List<RoleServiceMappingResponse>> getForRole(@PathVariable Long roleId) {
        return ResponseEntity.ok(mappingService.getMappingsForRole(roleId));
    }

    /**
     * Get mappings for a service
     */
    @GetMapping("/service/{serviceId}")
    public ResponseEntity<List<RoleServiceMappingResponse>> getForService(@PathVariable Long serviceId) {
        return ResponseEntity.ok(mappingService.getMappingsForService(serviceId));
    }

    /**
     * Unmap a role & service (delete single mapping)
     */
    @DeleteMapping("/role/{roleId}/service/{serviceId}")
    public ResponseEntity<Void> unmapRoleService(@PathVariable Long roleId, @PathVariable Long serviceId) {
        mappingService.unmapRoleService(roleId, serviceId);
        return ResponseEntity.noContent().build();
    }
}
