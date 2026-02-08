package com.pharmaproject.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/test")
@CrossOrigin(origins = "*")
@Tag(name = "Test", description = "Role-based access testing")
public class TestController {

    @GetMapping("/user")
    @PreAuthorize("hasAnyRole('ADMIN', 'CUSTOMER')")
    @Operation(summary = "Test user access", description = "Any authenticated user can access")
    @SecurityRequirement(name = "Bearer Authentication")
    public ResponseEntity<String> userAccess(Authentication auth) {
        return ResponseEntity.ok("Hello " + auth.getName() + "! You have user access.");
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Test admin access", description = "Only admin users can access")
    @SecurityRequirement(name = "Bearer Authentication")
    public ResponseEntity<String> adminAccess(Authentication auth) {
        return ResponseEntity.ok("Hello " + auth.getName() + "! You have admin access.");
    }
}