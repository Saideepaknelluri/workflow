// package com.cgg.workflow.controller;

// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.CrossOrigin;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RestController;

// import com.cgg.workflow.dto.NormalUserResponse;
// import com.cgg.workflow.dto.NormalUserSignupRequest;
// import com.cgg.workflow.service.NormalUserService;

// import lombok.RequiredArgsConstructor;

// @RestController
// @RequestMapping("/api/admin/normal-users")
// @RequiredArgsConstructor
// @CrossOrigin(origins = "*")
// public class AdminNormalUserController {

//     private final NormalUserService normalUserService;

//     /**
//      * Admin creates a NormalUser (minimal record), optionally with roleId to make them EMP.
//      * POST /api/admin/normal-users
//      */
//     @PostMapping
//     public ResponseEntity<NormalUserResponse> createNormalUser(@RequestBody NormalUserSignupRequest req) {
//         NormalUserResponse res = normalUserService.signup(req);
//         return ResponseEntity.ok(res);
//     }
// }
