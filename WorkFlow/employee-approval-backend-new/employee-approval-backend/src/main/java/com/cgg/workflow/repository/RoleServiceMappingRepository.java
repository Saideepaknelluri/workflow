package com.cgg.workflow.repository;

import com.cgg.workflow.entity.Role;
import com.cgg.workflow.entity.RoleServiceMapping;
import com.cgg.workflow.entity.ServiceMaster;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RoleServiceMappingRepository extends JpaRepository<RoleServiceMapping, Long> {

    List<RoleServiceMapping> findByRole(Role role);

    List<RoleServiceMapping> findByService(ServiceMaster service);

    Optional<RoleServiceMapping> findByRoleAndService(Role role, ServiceMaster service);

    void deleteByRole(Role role);

    void deleteByRoleAndService(Role role, ServiceMaster service);
}
