package com.pencher.backend.service;

import com.pencher.backend.domain.AppUser;
import com.pencher.backend.domain.EmployeeProfile;
import com.pencher.backend.domain.PunchLog;
import com.pencher.backend.domain.Role;
import com.pencher.backend.repository.AdminTeamAccessRepository;
import com.pencher.backend.repository.AppUserRepository;
import com.pencher.backend.repository.EmployeeProfileRepository;
import com.pencher.backend.repository.PunchLogRepository;
import com.pencher.backend.security.AppUserPrincipal;
import com.pencher.backend.security.SecurityUtils;
import com.pencher.backend.web.dto.PunchCreateRequest;
import com.pencher.backend.web.dto.PunchLogResponse;
import java.time.Instant;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PunchService {
  private final EmployeeProfileRepository employeeProfileRepository;
  private final PunchLogRepository punchLogRepository;
  private final PunchValidationService punchValidationService;
  private final SecurityUtils securityUtils;
  private final AppUserRepository appUserRepository;
  private final AdminTeamAccessRepository adminTeamAccessRepository;

  public PunchService(
      EmployeeProfileRepository employeeProfileRepository,
      PunchLogRepository punchLogRepository,
      PunchValidationService punchValidationService,
      SecurityUtils securityUtils,
      AppUserRepository appUserRepository,
      AdminTeamAccessRepository adminTeamAccessRepository) {
    this.employeeProfileRepository = employeeProfileRepository;
    this.punchLogRepository = punchLogRepository;
    this.punchValidationService = punchValidationService;
    this.securityUtils = securityUtils;
    this.appUserRepository = appUserRepository;
    this.adminTeamAccessRepository = adminTeamAccessRepository;
  }

  @Transactional
  public PunchLogResponse createPunchForCurrentUser(PunchCreateRequest request) {
    AppUserPrincipal principal = securityUtils.currentUser();
    EmployeeProfile employee =
        employeeProfileRepository
            .findByUserId(principal.getUserId())
            .orElseThrow(
                () ->
                    new ApiException(
                        HttpStatus.BAD_REQUEST,
                        "Current user has no employee profile and cannot punch"));

    PunchLog lastLog = punchLogRepository.findTopByEmployeeIdOrderByTimestampDesc(employee.getId()).orElse(null);
    punchValidationService.validateTransition(lastLog, request.eventType());

    PunchLog log = new PunchLog();
    log.setEmployee(employee);
    log.setEventType(request.eventType());
    if (request.source() != null && !request.source().isBlank()) {
      log.setSource(request.source());
    }
    log.setNote(request.note());
    log.setTimestamp(Instant.now());
    return toResponse(punchLogRepository.save(log));
  }

  @Transactional(readOnly = true)
  public List<PunchLogResponse> getMyLogs(Instant from, Instant to) {
    AppUserPrincipal principal = securityUtils.currentUser();
    EmployeeProfile employee =
        employeeProfileRepository
            .findByUserId(principal.getUserId())
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Employee profile not found"));

    return punchLogRepository.findAllByEmployeeIdAndTimestampBetweenOrderByTimestampAsc(employee.getId(), from, to)
        .stream().map(this::toResponse).toList();
  }

  @Transactional(readOnly = true)
  public List<PunchLogResponse> getEmployeeLogs(Long employeeId, Instant from, Instant to) {
    AppUserPrincipal principal = securityUtils.currentUser();
    EmployeeProfile target =
        employeeProfileRepository
            .findById(employeeId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Employee not found"));

    if (principal.getRole() == Role.EMPLOYEE) {
      EmployeeProfile self =
          employeeProfileRepository
              .findByUserId(principal.getUserId())
              .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Employee profile not found"));
      if (!self.getId().equals(employeeId)) {
        throw new ApiException(HttpStatus.FORBIDDEN, "You can only access your own logs");
      }
    } else if (principal.getRole() == Role.ADMIN) {
      boolean allowed =
          adminTeamAccessRepository.existsByAdminUserIdAndTeamId(principal.getUserId(), target.getTeam().getId());
      if (!allowed) {
        throw new ApiException(HttpStatus.FORBIDDEN, "You are not assigned to this employee's team");
      }
    }

    return punchLogRepository.findAllByEmployeeIdAndTimestampBetweenOrderByTimestampAsc(employeeId, from, to).stream()
        .map(this::toResponse).toList();
  }

  @Transactional(readOnly = true)
  public List<PunchLogResponse> getTeamLogs(Long teamId, Instant from, Instant to) {
    AppUserPrincipal principal = securityUtils.currentUser();
    if (principal.getRole() == Role.EMPLOYEE) {
      throw new ApiException(HttpStatus.FORBIDDEN, "Employees cannot access team logs");
    }
    if (principal.getRole() == Role.ADMIN
        && !adminTeamAccessRepository.existsByAdminUserIdAndTeamId(principal.getUserId(), teamId)) {
      throw new ApiException(HttpStatus.FORBIDDEN, "You are not assigned to this team");
    }

    return punchLogRepository.findAllByEmployeeTeamIdAndTimestampBetweenOrderByTimestampAsc(teamId, from, to).stream()
        .map(this::toResponse).toList();
  }

  @Transactional(readOnly = true)
  public AppUser getCurrentUserEntity() {
    AppUserPrincipal principal = securityUtils.currentUser();
    return appUserRepository
        .findById(principal.getUserId())
        .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "User not found"));
  }

  private PunchLogResponse toResponse(PunchLog log) {
    EmployeeProfile e = log.getEmployee();
    return new PunchLogResponse(
        log.getId(),
        e.getId(),
        e.getUser().getId(),
        e.getFirstName() + " " + e.getLastName(),
        e.getTeam().getId(),
        e.getTeam().getName(),
        log.getEventType(),
        log.getTimestamp(),
        log.getSource(),
        log.getNote());
  }
}
