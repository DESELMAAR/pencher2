package com.pencher.backend.web.dto;

import com.pencher.backend.domain.PunchType;
import java.time.Instant;

public record PunchLogResponse(
    Long id,
    Long employeeId,
    Long employeeUserId,
    String employeeName,
    Long teamId,
    String teamName,
    PunchType eventType,
    Instant timestamp,
    String source,
    String note) {}
