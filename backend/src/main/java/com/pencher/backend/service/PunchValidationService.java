package com.pencher.backend.service;

import com.pencher.backend.domain.PunchLog;
import com.pencher.backend.domain.PunchType;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class PunchValidationService {
  public void validateTransition(PunchLog lastLog, PunchType incomingType) {
    PunchType lastType = lastLog == null ? null : lastLog.getEventType();

    switch (incomingType) {
      case WORK_START -> {
        if (lastType != null && lastType != PunchType.WORK_END) {
          throw new ApiException(HttpStatus.BAD_REQUEST, "Cannot start work before ending previous session");
        }
      }
      case BREAK_START, LUNCH_START -> {
        if (lastType == null
            || !(lastType == PunchType.WORK_START
                || lastType == PunchType.BREAK_END
                || lastType == PunchType.LUNCH_END)) {
          throw new ApiException(HttpStatus.BAD_REQUEST, "Break/lunch can start only while working");
        }
      }
      case BREAK_END -> {
        if (lastType != PunchType.BREAK_START) {
          throw new ApiException(HttpStatus.BAD_REQUEST, "Break end requires break start");
        }
      }
      case LUNCH_END -> {
        if (lastType != PunchType.LUNCH_START) {
          throw new ApiException(HttpStatus.BAD_REQUEST, "Lunch end requires lunch start");
        }
      }
      case WORK_END -> {
        if (lastType == null
            || !(lastType == PunchType.WORK_START
                || lastType == PunchType.BREAK_END
                || lastType == PunchType.LUNCH_END)) {
          throw new ApiException(HttpStatus.BAD_REQUEST, "Work end is only allowed from working state");
        }
      }
      default -> throw new ApiException(HttpStatus.BAD_REQUEST, "Invalid event");
    }
  }
}
