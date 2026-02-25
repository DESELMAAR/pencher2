package com.pencher.backend.service;

import com.pencher.backend.security.AppUserPrincipal;
import com.pencher.backend.security.JwtService;
import com.pencher.backend.web.dto.AuthLoginRequest;
import com.pencher.backend.web.dto.AuthResponse;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
  private final AuthenticationManager authenticationManager;
  private final JwtService jwtService;

  public AuthService(AuthenticationManager authenticationManager, JwtService jwtService) {
    this.authenticationManager = authenticationManager;
    this.jwtService = jwtService;
  }

  public AuthResponse login(AuthLoginRequest request) {
    Authentication authentication =
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.email(), request.password()));

    AppUserPrincipal principal = (AppUserPrincipal) authentication.getPrincipal();
    String token =
        jwtService.generateToken(
            principal.getUserId(), principal.getRole().name(), principal.getUsername());
    return new AuthResponse(token, "Bearer", principal.getRole().name());
  }
}
