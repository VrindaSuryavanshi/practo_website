import React from 'react'
import {useEffect, useState} from 'react'
import { FaStar, FaCheckCircle, FaPhoneAlt } from "react-icons/fa";
import { useSearchParams } from "next/navigation";

const DoctorsDetails = ({doctor}) => {

  const [doctorsLen,setDoctorsLen] =useState([]);

useEffect(() => {

  setDoctorsLen(doctor);     

    }, []);   

  return (
    <div className="p-4 ">
     
                
          <div key={doctor.id}   className="flex flex-col md:flex-row shadow-md p-4 mb-4 rounded-lg">

            <div className="flex-1 flex gap-4">
             
             <div className="relative w-32 h-32">
  <img
    src={doctor.imageUrl || '/doctor-placeholder.png'}
    alt={doctor.name}
    className="w-32 h-32 rounded-full object-cover border-2 border-gray-300"
  />
  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-70 
  text-black text-sm font-semibold px-4  rounded z-10">
    {doctor.name}
  </div>
</div>

              <div>
                <h3 className="text-xl font-bold">{doctor.name}</h3>
                <p className="text-gray-600">{doctor.specialization}</p>
                <p className="text-gray-600">{doctor.experience} years experience</p>
                <p className="text-gray-600">{doctor.location}</p>
                 <p className="text-gray-600">₹{doctor.fee} Consultation Fee</p>

                  <div className="flex items-center  mt-2"><FaStar className="text-yellow-500"/>
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium text-sm">
                      
                      {doctor.ratingPercent}% patient satisfaction
                      </span>
                  </div>
              </div>
            </div>
                  <div className="flex flex-col justify-between items-center mt-4 md:mt-0 md:w-1/3 text-right ">
                      {doctor.availableToday ? (
                      <div>
                        <p className="text-green-600 font-semibold text-sm flex items-center justify-center mb-4">
                          <FaCheckCircle className="mr-1" />
                          Available Today
                        </p>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-16 py-2  rounded-lg font-medium transition duration-300">
                          
                          Book Clinic Visit 
                          <p className="text-gray-300 text-xs">No Booking Fee</p> 
                                                
                          </button>
                           <button className="mt-4 text-blue-500 font-medium flex items-center px-15 py-2 gap-2 border border-blue-300 rounded-lg">
                          <FaPhoneAlt /> Contact Clinic
                          </button>
                          </div>
                          ):(
              <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-16 py-2 rounded-lg font-medium transition duration-300">
                          
                          Book Clinic Visit                          
                       
                          </button>)
}
                  </div>
          </div>
        
    </div>
  )
}
export default  DoctorsDetails