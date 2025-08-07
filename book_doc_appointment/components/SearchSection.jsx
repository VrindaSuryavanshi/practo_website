"use client"
import React from 'react'
import { MapPinIcon ,MagnifyingGlassIcon } from '@heroicons/react/24/solid';

import {useRouter} from 'next/navigation';
import { useState } from 'react';
const SearchSection = () => {
    const [location, setLocation] = React.useState('');
    const [searchTerm, setSearchTerm] = React.useState('');
    const router = useRouter();

    const handleSearch = (e) => {
        if (searchTerm.trim() && e.key === 'Enter') {
            router.push(`/doctorslist?location=${encodeURIComponent(location)}&searchTerm=${encodeURIComponent(searchTerm)}`);
            
                }
    }
    const handleLocationSearch = (e) => {
       
        if (location.trim() ) {
            // router.push(`/doctorsList?location=${encodeURIComponent(location)}`);

        }
    }

  return (
   <section className="w-full px-4">
    <div className="max-w-4xl mx-auto text-center ">
        <div className="flex flex-col items-center justify-center sm:flex-row ">
            <div className="h-12 flex items-center w-full sm:w-1/2 border border-gray-200 backdrop-blur-md py-2 shadow-md bg-white">
                <MapPinIcon className="h-6 w-6 text-gray-500 mr-2" />
                <input 
                    type="text" 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    onKeyDown={handleLocationSearch}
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

    <div className="w-full flex sm:items-center items-center justify-center mt-4 px-4">
        
      
        <div className="flex flex-wrap sm:items-center sm:justify-center gap-4 sm:gap-8 sm:ml-4">
              <p className="text-gray-600sm:mb-2">
            <span className="text-gray-500">Popular searches :</span>
        </p>
            <span className="text-gray-500">Cardiologist</span>
             <span className="text-gray-500">Orthopedic</span>
            <span className="text-gray-500">Dentist</span>
            <span className="text-gray-500">Dermatologist</span>
            <span className="text-gray-500">Pediatrician</span>

            
             <select className="w-20 text-gray-500">    
                  <option value="Cardiologist p-2 border border-gray-500">Others</option>       
                 <option value="Cardiologist">Gynecologist</option>
                <option value="Cardiologist">Cardiologist</option>            
                <option value="Neurologist">Neurologist</option>
                <option value="Psychiatrist">Psychiatrist</option>
                <option value="Orthopedic">Orthopedic</option>
                
            </select>
          
            
        </div>
    </div>

    </section>
  )
}

export default SearchSection