package com.cgg.workflow.repository;

import com.cgg.workflow.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RoleRepository extends JpaRepository<Role, Long> {

    // Find by role name (for uniqueness checks)
    Optional<Role> findByRoleNameIgnoreCase(String roleName);

    // Get only active (not deleted) roles
    List<Role> findByDeletedFalse();
}
