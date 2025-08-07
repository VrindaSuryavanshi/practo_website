import React from 'react'
import {
  ChatBubbleLeftRightIcon,
  ShoppingBagIcon,
  BeakerIcon,
  BookOpenIcon,
  UserGroupIcon,
  DocumentTextIcon,
    ShoppingCartIcon,
} from '@heroicons/react/24/solid';

import {  DocumentIcon } from '@heroicons/react/24/outline';
const Facility = () => {
  return (
    <div className="w-full flex flex-wrap justify-center items-center gap-6  bg-sky-950">
        <div className="flex  justify-center items-center sm:gap-10 py-8 text-white-500">
            <div className=" px-4 flex items-center flex-col border-r border-gray-500" >
                <ChatBubbleLeftRightIcon className="h-6 w-6 text-gray-300 mr-2" />
                <p className="text-gray-300">Consult a doctor</p>
            </div>
        </div>
      
         <div className="flex justify-center items-center  text-white-500">
            <div className=" w-45 flex items-center flex-col border-r border-gray-500" >
                <ShoppingCartIcon className="h-6 w-6 text-gray-300 mr-2" />
                <p className="text-gray-300">Order Medicines</p>
            </div>
        </div>

        <div className="flex justify-center items-center  text-white-500">
            <div className=" w-45 flex items-center flex-col border-r border-gray-500" >
                <DocumentTextIcon className="h-6 w-6 text-gray-300 mr-2" />
                <p className="text-gray-300" >View Medical record</p>
            </div>
        </div>

        <div className="flex justify-center items-center  text-white-500"> 
            <div className=" w-45 flex items-center flex-col border-r border-gray-500" >
                <BeakerIcon className="h-6 w-6 text-gray-300 mr-2" />
                <p className="text-gray-300">Book Lab Test</p>
                </div>
        </div>
        
         <div className="flex justify-center items-center  text-white-500">
            <div className=" w-45 flex items-center flex-col border-r border-gray-500" > 
                <DocumentIcon className="h-6 w-6 text-gray-300 mr-2" />
                <p className="text-gray-300">Read Articles</p>
            </div>
        </div>

          <div className="flex justify-center items-center  text-white-500">
            <div   className="flex items-center flex-col">
                <ShoppingBagIcon className="h-6 w-6 text-gray-300 mr-2" />
                <p className="text-gray-300">For healthcare provider</p>
            </div>
        </div>
    </div>
  )
}

export default Facility