package com.pencher.backend.repository;

import com.pencher.backend.domain.PunchLog;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PunchLogRepository extends JpaRepository<PunchLog, Long> {
  List<PunchLog> findAllByEmployeeIdAndTimestampBetweenOrderByTimestampAsc(
      Long employeeId, Instant from, Instant to);

  List<PunchLog> findAllByEmployeeTeamIdAndTimestampBetweenOrderByTimestampAsc(
      Long teamId, Instant from, Instant to);

  Optional<PunchLog> findTopByEmployeeIdOrderByTimestampDesc(Long employeeId);
}
