package com.pencher.backend.web;

import com.pencher.backend.service.PunchService;
import com.pencher.backend.web.dto.PunchLogResponse;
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
@RequestMapping("/api/employees")
public class EmployeeLogsController {
  private final PunchService punchService;

  public EmployeeLogsController(PunchService punchService) {
    this.punchService = punchService;
  }

  @PreAuthorize("hasAnyRole('EMPLOYEE','ADMIN','SUPER_ADMIN')")
  @GetMapping("/{employeeId}/punches")
  public List<PunchLogResponse> employeeLogs(
      @PathVariable Long employeeId,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
    Instant fromInstant = (from == null ? LocalDate.now().minusMonths(1) : from).atStartOfDay().toInstant(ZoneOffset.UTC);
    Instant toInstant = (to == null ? LocalDate.now().plusDays(1) : to.plusDays(1)).atStartOfDay().toInstant(ZoneOffset.UTC);
    return punchService.getEmployeeLogs(employeeId, fromInstant, toInstant);
  }
}
