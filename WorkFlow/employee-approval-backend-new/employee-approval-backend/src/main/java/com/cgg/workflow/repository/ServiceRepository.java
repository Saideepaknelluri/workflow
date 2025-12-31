package com.cgg.workflow.repository;

import com.cgg.workflow.entity.ServiceMaster;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ServiceRepository extends JpaRepository<ServiceMaster, Long> {

    List<ServiceMaster> findByActiveTrue();

    Optional<ServiceMaster> findByServiceNameIgnoreCase(String serviceName);
}
