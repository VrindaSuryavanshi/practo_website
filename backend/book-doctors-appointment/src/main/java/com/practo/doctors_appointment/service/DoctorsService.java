package com.practo.doctors_appointment.service;

import com.practo.doctors_appointment.model.Doctors;
import org.springframework.stereotype.Service;

import java.util.List;


public interface DoctorsService {
    Doctors saveDoctors(Doctors doctors) ;

    List<Doctors> getAllSpecialDoc(String location,String specialization);
}
