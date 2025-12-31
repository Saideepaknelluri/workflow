package com.cgg.workflow.service;

import com.cgg.workflow.dto.RoleHierarchyRequest;
import com.cgg.workflow.dto.RoleHierarchyResponse;
import com.cgg.workflow.entity.Role;
import com.cgg.workflow.entity.RoleHierarchy;
import com.cgg.workflow.entity.ServiceMaster;
import com.cgg.workflow.repository.RoleHierarchyRepository;
import com.cgg.workflow.repository.RoleRepository;
import com.cgg.workflow.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.IntStream;

@Service
@RequiredArgsConstructor
public class RoleHierarchyService {

    private final RoleHierarchyRepository hierarchyRepository;
    private final ServiceRepository serviceRepository;
    private final RoleRepository roleRepository;

    /**
     * Replace the hierarchy for a given service with the ordered list of roleIds.
     * roleIds[0] -> levelNo = 1 (lowest)
     */
    @Transactional
    public List<RoleHierarchyResponse> saveHierarchy(RoleHierarchyRequest request) {
        ServiceMaster service = serviceRepository.findById(request.getServiceId())
                .orElseThrow(() -> new RuntimeException("Service not found: " + request.getServiceId()));

        List<Long> roleIds = request.getRoleIds();
        if (roleIds == null || roleIds.isEmpty()) {
            // clear existing hierarchy
            hierarchyRepository.deleteByService(service);
            return List.of();
        }

        // Validate uniqueness of roleIds in the list
        long distinctCount = roleIds.stream().distinct().count();
        if (distinctCount != roleIds.size()) {
            throw new RuntimeException("Duplicate roles provided in hierarchy. Each level must use a unique role.");
        }

        // Validate all role ids exist
        List<Role> roles = roleIds.stream()
                .map(id -> roleRepository.findById(id)
                        .orElseThrow(() -> new RuntimeException("Role not found: " + id)))
                .toList();

        // Clear existing rows for service and insert new ones
        hierarchyRepository.deleteByService(service);

        List<RoleHierarchy> saved = IntStream.range(0, roles.size())
                .mapToObj(i -> {
                    Role r = roles.get(i);
                    RoleHierarchy rh = RoleHierarchy.builder()
                            .service(service)
                            .levelNo(i + 1) // level numbering starts at 1
                            .role(r)
                            .build();
                    return hierarchyRepository.save(rh);
                })
                .toList();

        return saved.stream().map(this::toDto).toList();
    }

    public List<RoleHierarchyResponse> getHierarchyForService(Long serviceId) {
        ServiceMaster service = serviceRepository.findById(serviceId)
                .orElseThrow(() -> new RuntimeException("Service not found: " + serviceId));

        return hierarchyRepository.findByServiceOrderByLevelNoAsc(service).stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public void deleteHierarchyForService(Long serviceId) {
        ServiceMaster service = serviceRepository.findById(serviceId)
                .orElseThrow(() -> new RuntimeException("Service not found: " + serviceId));
        hierarchyRepository.deleteByService(service);
    }

    private RoleHierarchyResponse toDto(RoleHierarchy rh) {
        return RoleHierarchyResponse.builder()
                .hierarchyId(rh.getId())
                .serviceId(rh.getService().getId())
                .serviceName(rh.getService().getServiceName())
                .levelNo(rh.getLevelNo())
                .roleId(rh.getRole().getId())
                .roleName(rh.getRole().getRoleName())
                .build();
    }
}
