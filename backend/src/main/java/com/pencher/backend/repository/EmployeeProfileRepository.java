package com.pencher.backend.repository;

import com.pencher.backend.domain.EmployeeProfile;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeProfileRepository extends JpaRepository<EmployeeProfile, Long> {
  Optional<EmployeeProfile> findByUserId(Long userId);
}
