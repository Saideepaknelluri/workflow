package com.cgg.workflow.repository;

import com.cgg.workflow.entity.ApplicationTask;
import com.cgg.workflow.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicationTaskRepository extends JpaRepository<ApplicationTask, Long> {

    // Pending tasks by role
    List<ApplicationTask> findByAssignedRoleAndCompletedFalse(Role role);

    // Pending tasks by roleId
    List<ApplicationTask> findByAssignedRole_IdAndCompletedFalse(Long roleId);

    // 🔥 REQUIRED — used in ApplicationService & TaskService
    List<ApplicationTask> findByApplication_Id(Long applicationId);

    // 🔥 REQUIRED — used in resubmit
    void deleteByApplication_Id(Long applicationId);
}
