package com.cgg.workflow.repository;

import com.cgg.workflow.entity.RoleHierarchy;
import com.cgg.workflow.entity.ServiceMaster;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RoleHierarchyRepository extends JpaRepository<RoleHierarchy, Long> {

    List<RoleHierarchy> findByServiceOrderByLevelNoAsc(ServiceMaster service);

    void deleteByService(ServiceMaster service);
}
