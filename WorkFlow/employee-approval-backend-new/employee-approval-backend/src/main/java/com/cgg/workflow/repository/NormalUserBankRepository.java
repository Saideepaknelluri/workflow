package com.cgg.workflow.repository;

import com.cgg.workflow.entity.NormalUserBank;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NormalUserBankRepository extends JpaRepository<NormalUserBank, Long> {
    List<NormalUserBank> findByNormalUserId(Long normalUserId);
}
