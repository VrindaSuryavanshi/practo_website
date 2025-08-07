'use client'

import React from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { useState } from 'react'
import Image from 'next/image';
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from '@headlessui/react'
import {
  ArrowPathIcon,
  Bars3Icon,
  ChartPieIcon,
  CursorArrowRaysIcon,
  FingerPrintIcon,
  SquaresPlusIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { ChevronDownIcon, PhoneIcon, PlayCircleIcon } from '@heroicons/react/20/solid'
import Home from './Home'

const navigation = [
  { name: 'For Corporates', href: '#' },
  { name: 'For Providers', href: '#' },
  { name: 'Security & help', href: '#' },
  
]

  const products = [
  { name: 'Analytics', description: 'Get a better understanding of your traffic', href: '#', icon: ChartPieIcon },
  { name: 'Engagement', description: 'Speak directly to your customers', href: '#', icon: CursorArrowRaysIcon },
  { name: 'Security', description: 'Your customers’ data will be safe and secure', href: '#', icon: FingerPrintIcon },
  { name: 'Integrations', description: 'Connect with third-party tools', href: '#', icon: SquaresPlusIcon },
  { name: 'Automations', description: 'Build strategic funnels that will convert', href: '#', icon: ArrowPathIcon },
]
const callsToAction = [
  { name: 'Watch demo', href: '#', icon: PlayCircleIcon },
  { name: 'Contact sales', href: '#', icon: PhoneIcon },
]
const Navbar = () => {
   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="bg-white">
    <header className="bg-white">
      <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between  lg:px-4 px-2 py-3">
        <div className="flex lg:flex-1 items-center h-full my-4 ">
          <a href="#" className="-m-1.5 p-1.5 ">
            <span className="sr-only">Your Company</span>
            {/* <Image
              alt="logo"
              src="/logo_image.png"
              
              width={100}
              height={60}
            /> */}
<div className="flex flex-row items-center justify-center ">
  <span className="w-3 h-3 rounded-full bg-sky-400 mt-3"></span>
  <span className="text-4xl font-bold text-violet-900 tracking-tight">practo</span>
  <span className="w-3 h-3 rounded-full bg-sky-400 mt-3"></span>

</div>

       </a>
         <div> 
          
           <PopoverGroup className="hidden lg:flex lg:gap-x-4 ml-16">
        
          <a href="#" 
          className="text-m/6 font-bold text-indigo-900 pb-1 border-b-2 border-indigo-600">
            Find Doctors
          </a>
          <a href="#" className="text-m/6 font-bold text-gray-900">
            Video Consult 
          </a><a href="#" className="text-m/6 font-bold text-gray-900">
            Surgeries 
          </a>

        </PopoverGroup>
        </div>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="size-6" />
          </button>
        </div>
       

        <div className="hidden lg:flex lg:flex-1 lg:justify-end items-center h-full my-4 ">
          <PopoverGroup className="hidden lg:flex lg:gap-x-4 mr-8 ">
            
          <Popover className="relative">
            <PopoverButton className="flex items-center gap-x-1 text-m/6 font-semibold text-gray-900">
           
              <a href="#" className="flex items-center rounded-lg  text-gray-900 hover:bg-gray-50">
              <span className="font-thin inline-block bg-blue-900 text-white text-xs px-1 rounded-full">New</span>
</a>
              For Corporates
             
            
              <ChevronDownIcon aria-hidden="true" className="size-5 flex-none text-gray-400" />
            </PopoverButton>

            <PopoverPanel
              transition
              className="absolute left-1/2 z-10 mt-3 w-screen max-w-md -translate-x-1/2 overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5 transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
            >
              <div className="p-4">
                {products.map((item) => (
                  <div
                    key={item.name}
                    className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50"
                  >
                    <div className="flex size-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                      <item.icon aria-hidden="true" className="size-6 text-gray-600 group-hover:text-indigo-600" />
                    </div>
                    <div className="flex-auto">
                      <a href={item.href} className="block font-semibold text-gray-900">
                        {item.name}
                        <span className="absolute inset-0" />
                      </a>
                      <p className="mt-1 text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50">
                {callsToAction.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="flex items-center justify-center gap-x-2.5 p-3 text-sm/6 font-semibold text-gray-900 hover:bg-gray-100"
                  >
                    <item.icon aria-hidden="true" className="size-5 flex-none text-gray-400" />
                    {item.name}
                  </a>
                ))}
              </div>
            </PopoverPanel>
          </Popover>

 <Popover className="relative">
            <PopoverButton className="flex items-center gap-x-1 text-m/6 font-semibold text-gray-900">
              For Providers
              <ChevronDownIcon aria-hidden="true" className="size-5 flex-none text-gray-400" />
            </PopoverButton>

            <PopoverPanel
              transition
              className="absolute left-1/2 z-10 mt-3 w-screen max-w-md -translate-x-1/2 overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5 transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in">
              <div className="p-4">
                {products.map((item) => (
                  <div
                    key={item.name}
                    className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50"
                  >
                    <div className="flex size-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                      <item.icon aria-hidden="true" className="size-6 text-gray-600 group-hover:text-indigo-600" />
                    </div>
                    <div className="flex-auto">
                      <a href={item.href} className="block font-semibold text-gray-900">
                        {item.name}
                        <span className="absolute inset-0" />
                      </a>
                      <p className="mt-1 text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50">
                {callsToAction.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="flex items-center justify-center gap-x-2.5 p-3 text-sm/6 font-semibold text-gray-900 hover:bg-gray-100"
                  >
                    <item.icon aria-hidden="true" className="size-5 flex-none text-gray-400" />
                    {item.name}
                  </a>
                ))}
              </div>
              
            </PopoverPanel>
          </Popover>

         
         <Popover className="relative">
            <PopoverButton className="flex items-center gap-x-1 text-m/6 font-semibold text-gray-900">
              Security & help
              <ChevronDownIcon aria-hidden="true" className="size-5 flex-none text-gray-400" />
            </PopoverButton>

            <PopoverPanel
              transition
              className="absolute left-1/2 z-10 mt-3 w-screen max-w-md -translate-x-1/2 overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5 transition data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
            >
              <div className="p-4">
                {products.map((item) => (
                  <div
                    key={item.name}
                    className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50"
                  >
                    <div className="flex size-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                      <item.icon aria-hidden="true" className="size-6 text-gray-600 group-hover:text-indigo-600" />
                    </div>
                    <div className="flex-auto">
                      <a href={item.href} className="block font-semibold text-gray-900">
                        {item.name}
                        <span className="absolute inset-0" />
                      </a>
                      <p className="mt-1 text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50">
                {callsToAction.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="flex items-center justify-center gap-x-2.5 p-3 text-sm/6 font-semibold text-gray-900 hover:bg-gray-100"
                  >
                    <item.icon aria-hidden="true" className="size-5 flex-none text-gray-400" />
                    {item.name}
                  </a>
                ))}
              </div>
            </PopoverPanel>
          </Popover> 
        </PopoverGroup>

          <a href="#"  className="text-sm text-gray-700 border border-gray-300 shadow-md rounded-md px-4 py-2 hover:bg-gray-200 transition">
            Login / SignUp
          </a>

        </div>
      </nav>
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="sr-only">Your Company</span>
              <img
                alt=""
                src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                className="h-8 w-auto"
              />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">            
              <div className="space-y=2 py-6">
                <div className="flex flex-col font -bold gap-y-4 gap-x-2 mb-16">
                  <a href="#" className="text-m/6 font-bold text-gray-900 pb-1 border-b-2 border-indigo-600">
                          <span>Find Doctors </span>
                  </a>
                  <a href="#" className="text-m/6 font-bold text-gray-900">
                          <span>Video Consult</span>
                  </a>
                  <a href="#" className="text-m/6 font-bold text-gray-900">
                          <span>Surgeries</span>
                  </a>                      
                </div>
                
                {navigation.map((item) => (
                  <Disclosure key={item.name} as="div" className="py-2">
                    {({ open }) => (
                      <>
                  
                        <DisclosureButton className="flex w-full items-center justify-between text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                          <span>{item.name}</span>
                          <ChevronDownIcon
                            aria-hidden="true"
                            className={`size-5 flex-none text-gray-400 ${open ? 'rotate-180' : ''}`}
                          />
                        </DisclosureButton>
                        <DisclosurePanel className="mt-2 space-y-2">
                          <a href={item.href} className="block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                            {products.map((product) => (
                              <div key={product.name} className="flex items-center gap-x-2">  
                                <product.icon aria-hidden="true" className="size-5 flex-none text-gray-400" />
                                <span>{product.name}</span> 
                              </div>
                            ))}
                          </a>
                        </DisclosurePanel>      
                      </>
                    )}
                  </Disclosure>
                ))}

               <div className="py-6 flex justify-center ">

               <a href="#"  className="text-sm text-gray-700 border border-gray-300 shadow-md rounded-md px-4 py-2 my-4 hover:bg-gray-200 transition">
            Login / SignUp
          </a>
          </div>

              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
 
    </div>
  )
}


export default Navbar
