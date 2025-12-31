package com.cgg.workflow.repository;

import com.cgg.workflow.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    // 🔥 FETCH USING user_master.user_id
  
 Optional<Application> findByUser_Id(Long userId);
}
