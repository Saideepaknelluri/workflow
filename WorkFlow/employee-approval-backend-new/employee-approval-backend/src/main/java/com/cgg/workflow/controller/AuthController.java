package com.cgg.workflow.controller;

import com.cgg.workflow.dto.AuthResponse;
import com.cgg.workflow.dto.AuthResponsetwo;
import com.cgg.workflow.dto.LoginRequest;
import com.cgg.workflow.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    /**
     * Single login endpoint - authenticate against user_master (UserEntity).
     * Body: { "username":"admin", "password":"Admin@123" }
     */
    @PostMapping("/login")
  
    public AuthResponsetwo login(@RequestBody LoginRequest request) {
        return authService.authenticate(request);
    }
}

