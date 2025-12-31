package com.cgg.workflow.service;

import com.cgg.workflow.dto.RoleRequest;
import com.cgg.workflow.entity.Role;
import com.cgg.workflow.repository.RoleRepository;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


import java.util.List;

@Service
@RequiredArgsConstructor
public class RoleService {

    private final RoleRepository roleRepository;

    @Transactional
    public Role createRole(RoleRequest request, HttpServletRequest httpRequest) {
        // Optional: check if role already exists
        roleRepository.findByRoleNameIgnoreCase(request.getRoleName())
            .ifPresent(r -> {
                throw new RuntimeException("Role with this name already exists");
            });

        String clientIp = httpRequest.getRemoteAddr();

        Role role = Role.builder()
                .roleName(request.getRoleName())
                .password(request.getPassword())   // later we can encode if needed
                .deleted(false)
                .createdIp(clientIp)
                .build();

        return roleRepository.save(role);
    }

    public List<Role> getActiveRoles() {
        return roleRepository.findByDeletedFalse();
    }

    @Transactional
    public void softDeleteRole(Long roleId) {
        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new RuntimeException("Role not found"));

        role.setDeleted(true);
        roleRepository.save(role);
    }
}
