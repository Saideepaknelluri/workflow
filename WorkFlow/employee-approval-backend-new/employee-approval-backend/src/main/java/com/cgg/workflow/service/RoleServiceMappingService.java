package com.cgg.workflow.service;

import com.cgg.workflow.dto.RoleServiceMappingRequest;
import com.cgg.workflow.dto.RoleServiceMappingResponse;
import com.cgg.workflow.entity.Role;
import com.cgg.workflow.entity.RoleServiceMapping;
import com.cgg.workflow.entity.ServiceMaster;
import com.cgg.workflow.repository.RoleRepository;
import com.cgg.workflow.repository.RoleServiceMappingRepository;
import com.cgg.workflow.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RoleServiceMappingService {

    private final RoleServiceMappingRepository mappingRepository;
    private final RoleRepository roleRepository;
    private final ServiceRepository serviceRepository;

    /**
     * Replace mappings for a role with the provided serviceIds.
     * If serviceIds is null -> throw error.
     * If serviceIds is empty list -> clear all mappings for role.
     */
    @Transactional
    public List<RoleServiceMappingResponse> mapRoleToServices(RoleServiceMappingRequest req) {
        Role role = roleRepository.findById(req.getRoleId())
                .orElseThrow(() -> new RuntimeException("Role not found: " + req.getRoleId()));

        // clear existing mappings
        mappingRepository.deleteByRole(role);

        if (req.getServiceIds() == null || req.getServiceIds().isEmpty()) {
            // return empty list (mappings cleared)
            return List.of();
        }

        // validate all services exist
        List<ServiceMaster> services = req.getServiceIds().stream()
                .map(id -> serviceRepository.findById(id)
                        .orElseThrow(() -> new RuntimeException("Service not found: " + id)))
                .collect(Collectors.toList());

        // create new mappings
        List<RoleServiceMapping> saved = services.stream()
                .map(s -> RoleServiceMapping.builder().role(role).service(s).build())
                .map(mappingRepository::save)
                .collect(Collectors.toList());

        return saved.stream().map(this::toDto).collect(Collectors.toList());
    }

    public List<RoleServiceMappingResponse> getMappingsForRole(Long roleId) {
        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new RuntimeException("Role not found: " + roleId));

        return mappingRepository.findByRole(role).stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public List<RoleServiceMappingResponse> getMappingsForService(Long serviceId) {
        ServiceMaster s = serviceRepository.findById(serviceId)
                .orElseThrow(() -> new RuntimeException("Service not found: " + serviceId));

        return mappingRepository.findByService(s).stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public void unmapRoleService(Long roleId, Long serviceId) {
        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new RuntimeException("Role not found: " + roleId));
        ServiceMaster service = serviceRepository.findById(serviceId)
                .orElseThrow(() -> new RuntimeException("Service not found: " + serviceId));

        mappingRepository.deleteByRoleAndService(role, service);
    }

    private RoleServiceMappingResponse toDto(RoleServiceMapping m) {
        return RoleServiceMappingResponse.builder()
                .mappingId(m.getId())
                .roleId(m.getRole().getId())
                .roleName(m.getRole().getRoleName())
                .serviceId(m.getService().getId())
                .serviceName(m.getService().getServiceName())
                .serviceUrl(m.getService().getServiceUrl())
                .build();
    }
}
