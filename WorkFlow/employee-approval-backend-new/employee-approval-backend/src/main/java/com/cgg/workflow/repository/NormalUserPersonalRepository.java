package com.cgg.workflow.repository;

import com.cgg.workflow.entity.NormalUserPersonal;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface NormalUserPersonalRepository extends JpaRepository<NormalUserPersonal, Long> {
    Optional<NormalUserPersonal> findByNormalUserId(Long normalUserId);
}
