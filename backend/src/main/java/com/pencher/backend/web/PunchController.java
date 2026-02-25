package com.pencher.backend.web;

import com.pencher.backend.service.PunchService;
import com.pencher.backend.web.dto.PunchCreateRequest;
import com.pencher.backend.web.dto.PunchLogResponse;
import jakarta.validation.Valid;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.List;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/punches")
public class PunchController {
  private final PunchService punchService;

  public PunchController(PunchService punchService) {
    this.punchService = punchService;
  }

  @PostMapping
  public PunchLogResponse create(@Valid @RequestBody PunchCreateRequest request) {
    return punchService.createPunchForCurrentUser(request);
  }

  @GetMapping("/me")
  public List<PunchLogResponse> myHistory(
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
    Instant fromInstant = (from == null ? LocalDate.now().minusMonths(1) : from).atStartOfDay().toInstant(ZoneOffset.UTC);
    Instant toInstant = (to == null ? LocalDate.now().plusDays(1) : to.plusDays(1)).atStartOfDay().toInstant(ZoneOffset.UTC);
    return punchService.getMyLogs(fromInstant, toInstant);
  }
}
