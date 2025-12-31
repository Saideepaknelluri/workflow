package com.cgg.workflow.repository;

import com.cgg.workflow.entity.NormalUserAddress;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NormalUserAddressRepository extends JpaRepository<NormalUserAddress, Long> {
    List<NormalUserAddress> findByNormalUserId(Long normalUserId);
}
