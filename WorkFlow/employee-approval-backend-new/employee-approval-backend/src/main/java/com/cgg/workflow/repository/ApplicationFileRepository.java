package com.cgg.workflow.repository;

import com.cgg.workflow.entity.ApplicationFile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicationFileRepository extends JpaRepository<ApplicationFile, Long> {
    // safer method that refers to the relation property id
    List<ApplicationFile> findByApplication_Id(Long applicationId);
}
