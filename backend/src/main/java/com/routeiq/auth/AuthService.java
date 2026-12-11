package com.routeiq.auth;

import com.routeiq.auth.dto.LoginRequest;
import com.routeiq.auth.dto.LoginResponse;
import com.routeiq.auth.dto.UserInfo;
import com.routeiq.common.NotFoundException;
import com.routeiq.security.JwtService;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository users;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository users, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.users = users;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest request) {
        AppUser user = users.findByEmailIgnoreCase(request.email().trim()).orElse(null);
        // Same message for "no such user" and "wrong password" so attackers cannot discover which emails exist.
        if (user == null || !passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new BadCredentialsException("Invalid email or password");
        }
        return new LoginResponse(
                jwtService.generateToken(user),
                "Bearer",
                jwtService.expirySeconds(),
                toInfo(user));
    }

    @Transactional(readOnly = true)
    public UserInfo me(Long userId) {
        return users.findById(userId)
                .map(AuthService::toInfo)
                .orElseThrow(() -> new NotFoundException("User not found"));
    }

    private static UserInfo toInfo(AppUser u) {
        return new UserInfo(u.getId(), u.getName(), u.getEmail(), u.getRole());
    }
}
