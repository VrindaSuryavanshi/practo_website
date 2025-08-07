package com.practo.doctors_appointment.controller;

import com.practo.doctors_appointment.model.Doctors;
import com.practo.doctors_appointment.service.DoctorsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(value = "http://localhost:3000")
@RestController
@RequestMapping("/api")
public class DoctorsController {


    @Autowired
    private DoctorsService doctorsService;

    public DoctorsController(DoctorsService doctorsService) {
        this.doctorsService = doctorsService;
    }

    @PostMapping("/doctors-details")
    public ResponseEntity<?> saveDoctors(@RequestBody Doctors doctors){
        doctorsService.saveDoctors(doctors);
        return  ResponseEntity.ok("Doctors Details saved!");
    }

    @GetMapping("/Doctors/{location}/{specialization}")
    public ResponseEntity<List<Doctors>> getAllDoctors(@PathVariable String location, @PathVariable String specialization){
            return  ResponseEntity.ok(doctorsService.getAllSpecialDoc(location,specialization));
    }
}
