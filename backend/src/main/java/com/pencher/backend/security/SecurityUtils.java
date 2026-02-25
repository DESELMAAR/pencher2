package com.pencher.backend.security;

import com.pencher.backend.domain.Role;
import com.pencher.backend.service.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Component
public class SecurityUtils {
  public AppUserPrincipal currentUser() {
    Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
    if (authentication == null || !(authentication.getPrincipal() instanceof AppUserPrincipal principal)) {
      throw new ApiException(HttpStatus.UNAUTHORIZED, "Unauthorized");
    }
    return principal;
  }

  public boolean hasRole(Role role) {
    return currentUser().getRole() == role;
  }
}
