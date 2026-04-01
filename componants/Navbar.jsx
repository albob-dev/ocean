import React from 'react'
import Image from 'next/image'

function Navbar() {
  return (
  <header className="bg-white dark:bg-gray-900">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="flex h-16 items-center justify-between">
      <div className="md:flex md:items-center md:gap-12 flex items-center gap-2 ">
        <a className="block text-teal-600 dark:text-teal-600" href="#">
          <span className="sr-only">Home</span>
          <Image src='/logo.png' width={45} height={45} alt='logo'/>
        </a>
          <h1 className='capitalize text-white text-xl font-bold tracking-wide cursor-pointer lg:-ml-9 '> ocean</h1>
      </div>

      <div className="hidden md:block">
        <nav aria-label="Global">
          <ul className="flex items-center gap-6 text-sm">
            <li>
              <a className="text-gray-500 transition font-semibold hover:text-sky-600 dark:text-white dark:hover:text-white/75" href="#features">
                Featurees
              </a>
            </li>

            <li>
              <a className="text-gray-500 transition font-semibold hover:text-sky-600 dark:text-white dark:hover:text-white/75" href="#pricing">
                Pricing
              </a>
            </li>

            <li>
              <a className="text-gray-500 transition font-semibold hover:text-sky-600 dark:text-white dark:hover:text-white/75" href="#test">
                Testimoninse
              </a>
            </li>

            <li>
              <a className="text-gray-500 transition font-semibold hover:text-sky-600 dark:text-white dark:hover:text-white/75" href="#contact">
                contact
              </a>
            </li>

            <li>
              <a className="text-gray-500 transition font-semibold hover:text-sky-600 dark:text-white dark:hover:text-white/75" href="#home" >
                Projects
              </a>
            </li>
            
          </ul>
        </nav>
      </div>

      <div className="flex items-center gap-4">
      
        <div className="sm:flex sm:gap-4">
          <a className="block rounded-md bg-sky-600 px-5 py-2.5 text-sm  font-semibold text-white transition hover:bg-teal-700" href="#">
            Login
          </a>

          <a className="hidden rounded-md bg-slate-800 px-5 py-2.5 text-sm  text-slate-100 font-semibold transition hover:text-teal-600/75 sm:block" href="#">
            Register
          </a>
        </div>
       

        <div className="block md:hidden">
          <button className="rounded-sm bg-gray-100 p-2 text-gray-600 transition hover:text-gray-600/75 dark:bg-gray-800 dark:text-white dark:hover:text-white/75">
            <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</header>
  )
}

export default Navbar