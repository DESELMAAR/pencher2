package com.pencher.backend.repository;

import com.pencher.backend.domain.AdminTeamAccess;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminTeamAccessRepository extends JpaRepository<AdminTeamAccess, Long> {
  boolean existsByAdminUserIdAndTeamId(Long adminUserId, Long teamId);

  List<AdminTeamAccess> findAllByAdminUserId(Long adminUserId);
}
