package com.pencher.backend.web.dto;

import com.pencher.backend.domain.PunchType;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record PunchCreateRequest(
    @NotNull PunchType eventType,
    @Size(max = 30) String source,
    @Size(max = 250) String note) {}
