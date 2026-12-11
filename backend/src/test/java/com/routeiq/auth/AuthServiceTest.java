package com.routeiq.auth;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import com.routeiq.auth.dto.LoginRequest;
import com.routeiq.auth.dto.LoginResponse;
import com.routeiq.security.JwtService;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.util.ReflectionTestUtils;

class AuthServiceTest {

    private final PasswordEncoder encoder = new BCryptPasswordEncoder();
    private final JwtService jwt = new JwtService("unit-test-secret-that-is-at-least-32-characters-long", 60);
    private UserRepository users;
    private AuthService service;

    @BeforeEach
    void setUp() {
        users = mock(UserRepository.class);
        service = new AuthService(users, encoder, jwt);
        AppUser driver = new AppUser("Dev", "dev@example.com", encoder.encode("Secret@123"), Role.DRIVER);
        ReflectionTestUtils.setField(driver, "id", 1L);
        when(users.findByEmailIgnoreCase("dev@example.com")).thenReturn(Optional.of(driver));
        when(users.findByEmailIgnoreCase("nobody@example.com")).thenReturn(Optional.empty());
    }

    @Test
    void correctPasswordReturnsTokenAndUser() {
        LoginResponse response = service.login(new LoginRequest("dev@example.com", "Secret@123"));

        assertEquals("Bearer", response.tokenType());
        assertEquals(Role.DRIVER, response.user().role());
        assertTrue(jwt.parse(response.token()).isPresent());
    }

    @Test
    void wrongPasswordIsRejected() {
        assertThrows(BadCredentialsException.class,
                () -> service.login(new LoginRequest("dev@example.com", "wrong")));
    }

    @Test
    void unknownEmailIsRejectedWithTheSameError() {
        assertThrows(BadCredentialsException.class,
                () -> service.login(new LoginRequest("nobody@example.com", "Secret@123")));
    }
}