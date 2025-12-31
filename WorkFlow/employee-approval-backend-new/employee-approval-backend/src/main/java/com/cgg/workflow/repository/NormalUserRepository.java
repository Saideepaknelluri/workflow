    package com.cgg.workflow.repository;

    import com.cgg.workflow.entity.NormalUser;
    import org.springframework.data.jpa.repository.JpaRepository;

    import java.util.Optional;

    public interface NormalUserRepository extends JpaRepository<NormalUser, Long> {
        Optional<NormalUser> findByUsername(String username);
    }
