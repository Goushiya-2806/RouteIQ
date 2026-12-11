package com.routeiq.auth.dto;

import com.routeiq.auth.Role;

/** What the frontend is allowed to know about the logged-in user (never the password hash). */
public record UserInfo(Long id, String name, String email, Role role) {
}
