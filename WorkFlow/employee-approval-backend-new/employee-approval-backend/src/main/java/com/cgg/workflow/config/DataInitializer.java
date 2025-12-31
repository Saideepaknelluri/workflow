package com.cgg.workflow.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.cgg.workflow.entity.Role;
import com.cgg.workflow.entity.UserEntity;
import com.cgg.workflow.repository.RoleRepository;
import com.cgg.workflow.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Bean
    public CommandLineRunner initData() {
        return args -> {

            // Create only ADMIN role on fresh start. Admin will create other roles as needed.
            Role adminRole = roleRepository.findByRoleNameIgnoreCase("ADMIN")
                    .orElseGet(() -> roleRepository.save(Role.builder()
                            .roleName("ADMIN")
                            .deleted(false)
                            .build()));

            // default admin user (only if not exists)
            String defaultAdminUsername = "admin";
            String defaultAdminPassword = "Admin@123"; // change after first login

            if (userRepository.findByUsername(defaultAdminUsername).isEmpty()) {
                UserEntity adminUser = UserEntity.builder()
                        .username(defaultAdminUsername)
                        .password(passwordEncoder.encode(defaultAdminPassword))
                        .role(adminRole)
                        .active(true)
                        .createdIp("SYSTEM_INIT")
                        .build();

                userRepository.save(adminUser);
                System.out.println("=== Default ADMIN user created ===");
                System.out.println("Username: " + defaultAdminUsername);
                System.out.println("Password: " + defaultAdminPassword);
            } else {
                System.out.println("=== ADMIN user already exists, skipping init ===");
            }

            System.out.println("== DataInitializer: only ADMIN role created by default ==");
        };
    }
}
