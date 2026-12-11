package com.routeiq.security;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.routeiq.auth.AppUser;
import com.routeiq.auth.Role;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

class JwtServiceTest {

    private static final String SECRET = "unit-test-secret-that-is-at-least-32-characters-long";

    private final AppUser dispatcher = withId(new AppUser("Dina", "dina@example.com", "hash", Role.DISPATCHER));

    private static AppUser withId(AppUser user) {
        ReflectionTestUtils.setField(user, "id", 1L);
        return user;
    }

    @Test
    void tokenRoundTripKeepsEmailAndRole() {
        JwtService jwt = new JwtService(SECRET, 60);

        Optional<AuthenticatedUser> parsed = jwt.parse(jwt.generateToken(dispatcher));

        assertTrue(parsed.isPresent());
        assertEquals("dina@example.com", parsed.get().email());
        assertEquals(Role.DISPATCHER, parsed.get().role());
    }

    @Test
    void tokenSignedWithAnotherSecretIsRejected() {
        JwtService other = new JwtService("a-completely-different-secret-with-32-plus-chars", 60);
        JwtService jwt = new JwtService(SECRET, 60);

        assertTrue(jwt.parse(other.generateToken(dispatcher)).isEmpty());
    }

    @Test
    void tamperedTokenIsRejected() {
        JwtService jwt = new JwtService(SECRET, 60);
        String token = jwt.generateToken(dispatcher);
        String tampered = token.substring(0, token.length() - 2) + (token.endsWith("AA") ? "BB" : "AA");

        assertTrue(jwt.parse(tampered).isEmpty());
    }

    @Test
    void expiredTokenIsRejected() {
        JwtService expired = new JwtService(SECRET, -5);

        assertTrue(expired.parse(expired.generateToken(dispatcher)).isEmpty());
    }

    @Test
    void garbageIsRejected() {
        JwtService jwt = new JwtService(SECRET, 60);

        assertTrue(jwt.parse("not-a-token").isEmpty());
        assertTrue(jwt.parse("").isEmpty());
    }

    @Test
    void shortSecretIsRefusedAtStartup() {
        assertThrows(IllegalStateException.class, () -> new JwtService("too-short", 60));
    }
}