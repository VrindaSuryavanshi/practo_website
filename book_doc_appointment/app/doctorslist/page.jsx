'use client';
import React from 'react'
import { MapPinIcon, MagnifyingGlassIcon } from '@heroicons/react/24/solid';
import {  FaCheckCircle } from "react-icons/fa";
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from './../../components/Navbar';
import SearchSection from './../../components/SearchSection';
import DoctorsDetails from './../../components/DoctorsDetails';

import { useEffect } from 'react';

const DoctorsList = () => {
    const searchParams = useSearchParams();
    const query = searchParams.get('searchTerm'); ;
    const locationQuery = searchParams.get('location') ;

    const [doctors, setDoctors] = useState([]);
    const [location, setLocation] = React.useState('');
    const [searchTerm, setSearchTerm] = React.useState('');
    const [loading , setLoading] = useState(false);
    const router = useRouter();

    const handleSearch = (e) => {
        if (e.key=== 'Enter' && searchTerm.trim()) {
                      router.push(
                        `/doctorslist?location=${encodeURIComponent(
                          location
                        )}&searchTerm=${encodeURIComponent(searchTerm)}`
                      );

            setSearchTerm(searchTerm)
            setLocation(location)
          }
    }
   
useEffect(() => {
        if (query)  setSearchTerm(query);        
        if (locationQuery) setLocation(locationQuery); 
              
},[query , locationQuery]);

useEffect(()=>{
    const fetchDoctors = async () => {
        if(!location || !searchTerm) return;

      try {
        setLoading(true);

        const response = await fetch(
          `http://localhost:5454/api/Doctors/${location}/${searchTerm}`
        );
        if (!response.ok) { 
          throw new Error('Network response was not ok');
        }
        const data = await response.json(); 
        setDoctors(data);
      } catch (error) {
        console.error('Error fetching doctors:', error);
        setDoctors([]);
      }finally{
        setLoading(false);
      }
    };
    // if(location && specialization){
      fetchDoctors();
    // }
    }, [searchTerm, location]);   

  
  return (
    <div>
        <Navbar />
        <div className="h-[2px] w-full bg-gradient-to-r from-gray-100/30 via-gray-300/50 to-gray-100/30 backdrop-blur-sm"></div>
      
            <div className="max-w-5xl mx-auto text-center ">          
                    <div className="flex flex-col items-center justify-center sm:flex-row  mt-8">
                        <div className="h-12 flex items-center w-full sm:w-1/2 border border-gray-200 backdrop-blur-md py-2 shadow-md bg-white">
                            <MapPinIcon className="h-6 w-6 text-gray-500 mr-2" />
                            <input 
                                type="text" 
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                onKeyDown={handleSearch}
                                className="flex-1 bg-transparent text-black outline-none"/>

                        </div>

                        <div className=" h-12 flex items-center w-full sm:w-1/2 border border-gray-300 backdrop-blur-md py-2 shadow-md bg-white">
                                    <MagnifyingGlassIcon className="h-6 w-6 text-gray-500 mr-2" />
                            <input 
                                type="text" 
                                placeholder="Search doctors, clinics , hospitals etc."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={handleSearch}
                                className="flex-1 bg-transparent text-black placeholder-gray-500 outline-none"/>
                            
                        </div>
                    </div>
            </div>
          
        <div className="w-full flex sm:items-center items-center justify-center mt-8 px-4 bg-sky-950 text-white py-4">
            
            <div className="flex flex-wrap gap-4 p-2">
                
                        <div className="w-40 text-white-100 bg-sky-800 inline-box p-0.5 px-2 py-0.5  items-center">
                        <select className="w-35 text-gray-200">
                            <option value="">Gender</option>
                            <option value="">male</option>
                            <option value="">female</option>
                        </select>
                        </div>

                        <div className="w-40 text-white-100 bg-sky-800 inline-box p-0.5 px-2 py-0.5  items-center">
                        <select className="w-35 text-gray-200">
                            <option value="">Patient Stories</option>
                            <option value="">patient 1 rane </option>
                            <option value="">patient</option>
                        </select>
                        </div>
                
                            <div className="w-40 text-white-100 bg-sky-800 inline-box p-0.5 px-2 py-0.5  items-center">
                            <select className="w-35 text-gray-200">
                                <option value="">Experience</option>
                                <option value=""></option>
                                <option value=""></option>
                            </select>
                            </div>

                            <div className="w-40 text-white-100 ">
                            <select className="w-23 text-gray-200">
                                <option value="">All Filters</option>
                                <option value=""></option>
                                <option value=""></option>
                            </select>
                            </div>
                    


                            <div className="w-60 flex items-center gap-2">
                                <p>Sort By</p>
                             <div className="w-40 text-white-100 bg-sky-800 inline-box p-0.5 px-2 py-0.5 items-center">                                    
                            <select className="w-35 text-gray-200">
                                <option value="">Relavance</option>
                                <option value=""></option>
                                <option value=""></option>
                            </select>
                            </div>
                              </div>
            </div>
       
           </div> 
    
            <div className ="max-w-5xl mx-auto my-10 px-4">
              {
                loading ? (
                  <p className="text-center text-gray-600">Loading doctors...</p>
                
                ):doctors.length > 0 ?( 
                  <>
                  <h5 className="text-lg font-bold text-black-800">{doctors.length} {doctors[0]?.specialization} available in{" "} {doctors[0].location}</h5>
                   <div className="flex flex-row py-4"> 
                   <FaCheckCircle className="mr-1 mt-1" /> 
                    <p> Book appoinments with minimum wait-time & verified doctor details</p>
                    </div>
                   { doctors.map((doctor,key)=>(
                      <DoctorsDetails key={key} doctor={doctor}/>
                   
                    ))}
                    </>
                ):(
                  <h1 className="text-center text-gray-700 text-lg">
                    No doctors found for this location
                    </h1>
                )
              }     
      </div>
      </div>
  )
}

export default DoctorsList