package com.pharmaproject.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.pharmaproject.security.JwtUtil;
import com.pharmaproject.dto.LoginRequest;
import com.pharmaproject.dto.SignupRequest;
import com.pharmaproject.entity.Cart;
import com.pharmaproject.entity.User;
import com.pharmaproject.enums.UserRole;
import com.pharmaproject.repository.CartRepository;
import com.pharmaproject.repository.UserRepository;

@Service
public class AuthServiceImpl implements AuthService {

    @Autowired 
    private UserRepository userRepository;
    @Autowired 
    private CartRepository cartRepository;
    @Autowired 
    private AuthenticationManager authManager;
    @Autowired 
    private PasswordEncoder encoder;
    @Autowired 
    private JwtUtil jwt;

    @Override
    public String signup(SignupRequest req) {
        if (userRepository.findByEmail(req.getEmail()).isPresent())
            throw new RuntimeException("Email already registered!");

        User user = new User();
        user.setName(req.getName());
        user.setEmail(req.getEmail());
        user.setPassword(encoder.encode(req.getPassword()));
        
        if (req.getEmail().toLowerCase().endsWith("@admin.com")) {
            user.setRole(UserRole.ADMIN);
        } else {
            user.setRole(UserRole.CUSTOMER);
        }

        Cart cart = new Cart();
        cart.setUser(user);
        user.setCart(cart);

        userRepository.save(user);
        return "User registered successfully!";
    }

    @Override
    public String login(LoginRequest req) {
        authManager.authenticate(new UsernamePasswordAuthenticationToken(
                req.getEmail(), req.getPassword()
        ));
        
        User user = userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return jwt.generateToken(req.getEmail(), user.getRole().name());
    }
}