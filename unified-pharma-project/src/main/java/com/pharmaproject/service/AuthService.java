package com.pharmaproject.service;

import com.pharmaproject.dto.LoginRequest;
import com.pharmaproject.dto.SignupRequest;

public interface AuthService {
    String signup(SignupRequest req);
    String login(LoginRequest req);
}