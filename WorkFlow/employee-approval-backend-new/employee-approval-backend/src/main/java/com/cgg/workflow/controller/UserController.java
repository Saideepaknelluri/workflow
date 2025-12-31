package com.cgg.workflow.controller;

import com.cgg.workflow.dto.UserRequest;
import com.cgg.workflow.dto.UserResponse;
import com.cgg.workflow.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    /**
     * Create user (by admin).
     * UI: Role dropdown (roleId), Username textbox, Password textbox.
     */
    @PostMapping
    public ResponseEntity<UserResponse> createUser(@RequestBody UserRequest request,
                                                   HttpServletRequest httpRequest) {
        UserResponse response = userService.createUser(request, httpRequest);
        return ResponseEntity.ok(response);
    }

    /**
     * List all users with their roles.
     */
    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }
}
