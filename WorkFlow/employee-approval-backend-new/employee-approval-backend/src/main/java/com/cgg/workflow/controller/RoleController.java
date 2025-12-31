package com.cgg.workflow.controller;

import com.cgg.workflow.dto.RoleRequest;
import com.cgg.workflow.entity.Role;
import com.cgg.workflow.service.RoleService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/roles")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // if your frontend is separate
public class RoleController {

    private final RoleService roleService;

    /**
     * Create a new role.
     * Admin enters roleName in textbox (and optional password), clicks Submit.
     * This API is called.
     */
    @PostMapping
    public ResponseEntity<Role> createRole(@RequestBody RoleRequest request,
                                           HttpServletRequest httpRequest) {
        Role created = roleService.createRole(request, httpRequest);
        return ResponseEntity.ok(created);
    }

    /**
     * Get all active (not deleted) roles.
     * Use this to populate dropdowns (Role Name) in other screens.
     */
    @GetMapping
    public ResponseEntity<List<Role>> getActiveRoles() {
        return ResponseEntity.ok(roleService.getActiveRoles());
    }

    /**
     * Soft delete role (easy delete).
     * Marks is_deleted = true, but does not remove from DB.
     */
    @DeleteMapping("/{roleId}")
    public ResponseEntity<Void> deleteRole(@PathVariable Long roleId) {
        roleService.softDeleteRole(roleId);
        return ResponseEntity.noContent().build();
    }
}
