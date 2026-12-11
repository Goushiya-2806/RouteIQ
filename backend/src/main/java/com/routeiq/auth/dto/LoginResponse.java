package com.routeiq.auth.dto;

public record LoginResponse(String token, String tokenType, long expiresInSeconds, UserInfo user) {
}
