package com.cgg.workflow.service;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.cgg.workflow.dto.AuthResponsetwo;
import com.cgg.workflow.dto.LoginRequest;
import com.cgg.workflow.dto.ServiceResponsetwo;
import com.cgg.workflow.entity.Role;
import com.cgg.workflow.entity.RoleServiceMapping;
import com.cgg.workflow.entity.UserEntity;
import com.cgg.workflow.repository.RoleRepository;
import com.cgg.workflow.repository.RoleServiceMappingRepository;
import com.cgg.workflow.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RoleServiceMappingRepository roleServiceMappingRepository;
    private final PasswordEncoder passwordEncoder;
    private final RoleRepository roleRepository;

    public AuthResponsetwo authenticate(LoginRequest request) {

       Role role = roleRepository.findByRoleNameIgnoreCase(request.getRoleName())
                .orElseThrow(() -> new RuntimeException("Invalid role"));

        // 2️⃣ Validate user exists for given username + role
        UserEntity user = userRepository
                .findByUsernameAndRole(request.getUsername(), role)
                .orElseThrow(() -> new RuntimeException("Invalid username or role"));

        // 2️⃣ Check password
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

       
        // 4️⃣ Fetch services for role
        List<RoleServiceMapping> mappings =
                roleServiceMappingRepository.findByRole(role);

        List<ServiceResponsetwo> services = mappings.stream()
                .map(mapping -> ServiceResponsetwo.builder()
                        .serviceId(mapping.getService().getId())
                        .serviceName(mapping.getService().getServiceName())
                        .serviceUrl(mapping.getService().getServiceUrl())
                        .build())
                .toList();

        // 5️⃣ Build response
        return AuthResponsetwo.builder()
                .userId(user.getId())
                .username(user.getUsername())
                .roleId(role.getId())
                .roleName(role.getRoleName())
                .services(services)
                .build();
    }
}
