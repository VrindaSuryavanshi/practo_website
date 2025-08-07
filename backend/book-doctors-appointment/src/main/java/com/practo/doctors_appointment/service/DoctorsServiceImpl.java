package com.practo.doctors_appointment.service;

import com.practo.doctors_appointment.entity.DoctorsEntity;
import com.practo.doctors_appointment.model.Doctors;
import com.practo.doctors_appointment.repository.DoctorsRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DoctorsServiceImpl implements DoctorsService {


    private DoctorsRepository doctorsRepository;

    public DoctorsServiceImpl(DoctorsRepository doctorsRepository) {
        this.doctorsRepository = doctorsRepository;
    }

    @Override
    public Doctors saveDoctors(Doctors doctors) {
        DoctorsEntity doctorsEntity = new DoctorsEntity();
        BeanUtils.copyProperties(doctors , doctorsEntity);

        doctorsRepository.save(doctorsEntity);
        return doctors;
    }


    @Override
    public List<Doctors> getAllSpecialDoc(String location,String specialization) {
        System.out.println("Location: " + location);
        System.out.println("Specialization: " + specialization);

        location=location.trim().toLowerCase();
        specialization=specialization.trim().toLowerCase();

        List<DoctorsEntity> doctorsEntities =doctorsRepository.findByLocationIgnoreCaseContainingAndSpecializationIgnoreCaseContaining(location,specialization);
        return  doctorsEntities.stream().map(entity->{
                    Doctors dto = new Doctors();
                    BeanUtils.copyProperties(entity,dto);
                    return dto;
                }).collect(Collectors.toList());
    }
}
