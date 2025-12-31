package com.cgg.workflow.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cgg.workflow.entity.Role;
import com.cgg.workflow.entity.UserEntity;

public interface UserRepository extends JpaRepository<UserEntity, Long> {

    Optional<UserEntity> findByUsername(String username);
     Optional<UserEntity> findByUsernameAndRole(String username, Role role);

}
