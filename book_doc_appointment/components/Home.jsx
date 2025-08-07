import React from 'react'
import SearchSection from './SearchSection';
import Facility from './Facility';

const Home = () => {
  return (
     <div className="h-[74vh] bg-cover bg-center" 
    style={{ backgroundImage: "url('/home_img.jpg')" }}>
      <div className="mx-auto max-w-7xl px-6 py-4 sm:px-8 lg:px-10">
        <h1 className="text-3xl flex justify-center font-bold tracking-tight text-white  sm:text-4xl">
          Your home for health       
        </h1>
        <h2 className="mt-16 text-3xl flex justify-center font-semibold tracking-tight text-white  sm:text-3xl">
Find and Book                    
        </h2>
        
            </div>

<SearchSection />
    </div>
  )
}

export default Home
