package com.practo.doctors_appointment.repository;

import com.practo.doctors_appointment.entity.DoctorsEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DoctorsRepository extends JpaRepository<DoctorsEntity,Long> {
    List<DoctorsEntity> findByLocationIgnoreCaseContainingAndSpecializationIgnoreCaseContaining(String location, String specialization);
}
