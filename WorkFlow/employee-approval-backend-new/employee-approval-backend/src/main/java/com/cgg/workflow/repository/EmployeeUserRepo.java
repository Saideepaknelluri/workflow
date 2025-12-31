package com.cgg.workflow.repository;


import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.cgg.workflow.entity.EmployeeUser;



@Repository
public interface EmployeeUserRepo extends JpaRepository<EmployeeUser, Long> {

    Optional<EmployeeUser> findByUserId(Long userId);

    boolean existsByUserId(Long UserId);

    // for Admin list
   
}
