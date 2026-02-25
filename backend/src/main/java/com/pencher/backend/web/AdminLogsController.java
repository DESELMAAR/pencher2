package com.pencher.backend.web;

import com.pencher.backend.web.dto.PunchLogResponse;
import com.pencher.backend.service.PunchService;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.List;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminLogsController {
  private final PunchService punchService;

  public AdminLogsController(PunchService punchService) {
    this.punchService = punchService;
  }

  @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
  @GetMapping("/teams/{teamId}/punches")
  public List<PunchLogResponse> teamLogs(
      @PathVariable Long teamId,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
    Instant fromInstant = (from == null ? LocalDate.now().minusMonths(1) : from).atStartOfDay().toInstant(ZoneOffset.UTC);
    Instant toInstant = (to == null ? LocalDate.now().plusDays(1) : to.plusDays(1)).atStartOfDay().toInstant(ZoneOffset.UTC);
    return punchService.getTeamLogs(teamId, fromInstant, toInstant);
  }

  @PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
  @GetMapping("/employees/{employeeId}/punches")
  public List<PunchLogResponse> employeeLogs(
      @PathVariable Long employeeId,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
    Instant fromInstant = (from == null ? LocalDate.now().minusMonths(1) : from).atStartOfDay().toInstant(ZoneOffset.UTC);
    Instant toInstant = (to == null ? LocalDate.now().plusDays(1) : to.plusDays(1)).atStartOfDay().toInstant(ZoneOffset.UTC);
    return punchService.getEmployeeLogs(employeeId, fromInstant, toInstant);
  }
}
