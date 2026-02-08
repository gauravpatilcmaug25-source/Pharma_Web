package com.pharmaproject.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import com.pharmaproject.dto.AuthResponse;
import com.pharmaproject.dto.LoginRequest;
import com.pharmaproject.dto.SignupRequest;
import com.pharmaproject.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
@Tag(name = "Authentication", description = "User registration and login")
public class AuthController {

    @Autowired private AuthService authService;

    @PostMapping("/signup")
    @Operation(summary = "Register new user", description = "Register with @admin.com email for admin role")
    public ResponseEntity<?> signup(@RequestBody SignupRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.signup(req));
    }

    @PostMapping("/login")
    @Operation(summary = "User login", description = "Login to get JWT token")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        String token = authService.login(req);
        return ResponseEntity.ok(new AuthResponse(token));
    }
}