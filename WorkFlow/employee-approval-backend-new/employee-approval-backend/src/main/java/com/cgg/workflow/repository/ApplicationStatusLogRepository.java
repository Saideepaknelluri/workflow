package com.cgg.workflow.repository;

import com.cgg.workflow.entity.ApplicationStatusLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicationStatusLogRepository extends JpaRepository<ApplicationStatusLog, Long> {
    // use underscore form for clarity and guaranteed resolution
    List<ApplicationStatusLog> findByApplication_IdOrderByCreatedAtAsc(Long applicationId);
}
