package com.routeiq.auth;

import com.routeiq.auth.dto.LoginRequest;
import com.routeiq.auth.dto.LoginResponse;
import com.routeiq.auth.dto.UserInfo;
import com.routeiq.security.AuthenticatedUser;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return service.login(request);
    }

    @GetMapping("/me")
    public UserInfo me(@AuthenticationPrincipal AuthenticatedUser principal) {
        return service.me(principal.id());
    }
}
