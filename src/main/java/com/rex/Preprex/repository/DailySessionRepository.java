package com.rex.Preprex.repository;

import com.rex.Preprex.model.DailySession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface DailySessionRepository extends JpaRepository<DailySession, Long> {
    List<DailySession> findByScheduledDate(LocalDate date);
}