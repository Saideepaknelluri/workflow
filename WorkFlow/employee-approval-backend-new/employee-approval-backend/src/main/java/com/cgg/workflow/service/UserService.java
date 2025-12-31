              package com.cgg.workflow.service;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cgg.workflow.dto.UserRequest;
import com.cgg.workflow.dto.UserResponse;
import com.cgg.workflow.entity.NormalUser;
import com.cgg.workflow.entity.Role;
import com.cgg.workflow.entity.UserEntity;
import com.cgg.workflow.repository.NormalUserRepository;
import com.cgg.workflow.repository.RoleRepository;
import com.cgg.workflow.repository.UserRepository;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final NormalUserRepository normalUserRepository;
    private final PasswordEncoder passwordEncoder;

    /**
     * Create a user (admin action).
     * If role is EMP and normalUserId provided -> link user_master.normal_user_id -> normal_users.normal_user_id
     * If role is EMP and normalUserId NOT provided -> create a minimal NormalUser and link it (optionally).
     */
    @Transactional
    public UserResponse createUser(UserRequest request, HttpServletRequest httpRequest) {

        Role role = roleRepository.findById(request.getRoleId())
                .orElseThrow(() -> new RuntimeException("Role not found with id: " + request.getRoleId()));

        // uniqueness
        userRepository.findByUsername(request.getUsername())
                .ifPresent(u -> { throw new RuntimeException("Username already exists: " + request.getUsername()); });

        String encodedPassword = passwordEncoder.encode(request.getPassword());
        String clientIp = httpRequest.getRemoteAddr();

        // NormalUser linkedNormalUser = null;
        // if (request.getNormalUserId() != null) {
        //     linkedNormalUser = normalUserRepository.findById(request.getNormalUserId())
        //             .orElseThrow(() -> new RuntimeException("NormalUser not found: " + request.getNormalUserId()));
        // } else {
        //     // If role is EMP we strongly prefer an explicit normalUserId.
        //     // Optionally, create a minimal NormalUser here (uncomment if you want automatic creation).
        //     if ("EMP".equalsIgnoreCase(role.getRoleName())) {
        //         throw new RuntimeException("When creating an EMP user, normalUserId must be provided. Create the NormalUser first or supply normalUserId.");
        //         /*
        //         // If you want automatic creation of minimal NormalUser, uncomment:
        //         NormalUser nu = NormalUser.builder()
        //                 .username(request.getUsername())
        //                 .passwordHash(encodedPassword) // optional, duplicated
        //                 .active(true)
        //                 .build();
        //         linkedNormalUser = normalUserRepository.save(nu);
        //         */
        //     }
        // }

        UserEntity user = UserEntity.builder()
                .username(request.getUsername())
                .password(encodedPassword)
                .role(role)
                .active(true)
                .createdIp(clientIp)
              //  .email(request.getEmail())
                .build();

        UserEntity saved = userRepository.save(user);

        return UserResponse.builder()
                .userId(saved.getId())
                .username(saved.getUsername())
                .roleId(saved.getRole().getId())
                .roleName(saved.getRole().getRoleName())
                .active(saved.getActive())
                .build();
    }

    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(u -> UserResponse.builder()
                        .userId(u.getId())
                        .username(u.getUsername())
                        .roleId(u.getRole().getId())
                        .roleName(u.getRole().getRoleName())
                        .active(u.getActive())
                        .build())
                .toList();
    }
}
