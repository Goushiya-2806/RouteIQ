package com.routeiq.security;

import com.routeiq.auth.Role;

/** The logged-in user as read from a valid JWT. Available in controllers via @AuthenticationPrincipal. */
public record AuthenticatedUser(Long id, String email, String name, Role role) {
}
