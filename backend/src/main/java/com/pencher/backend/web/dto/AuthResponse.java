package com.pencher.backend.web.dto;

public record AuthResponse(String accessToken, String tokenType, String role) {}
