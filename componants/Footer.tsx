import React from 'react'
import Logo from "@/componants/Logo"
import { Facebook, Github, InstagramIcon, Twitter, Youtube } from 'lucide-react'
import { footerColumns } from '@/app/constants/footerlinks'
import Image from 'next/image'

function Footer() {
    const currentYear = new Date().getFullYear()
  return (
    <footer className='pt-20 pb-4 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* links */}
        <div className='container mb-12 flex flex-col lg:flex-row'>
            <div className='basis-1/3 flex flex-col md:items-center lg:items-start gap-4 lg:gap-6'>
            <div className='flex items-center gap-2'>
            <Image src='/logo.png' width={45} height={45} alt='logo'/>
            <h1 className='capitalize text-white text-xl font-bold tracking-wide cursor-pointer'> ocean</h1>
            </div>
            
            <p className='text-lg'>
                Marking the world a batter place through consttructing elegant hierarchies
            </p>
            <ul className='flex items-center gap-4 lg:gap-6 mb-6 lg:mb-0'>
                <li className='cursor-pointer'>
                    <Facebook className='w-4 md:w-5 lg:w-6 h-4 md:h-5 lg:h-6 hover:text-sky-600 hover:translate-y-1 transition-all'/>
                </li>
                <li className='cursor-pointer'>
                    <Github className='w-4 md:w-5 lg:w-6 h-4 md:h-5 lg:h-6 hover:text-sky-600 hover:translate-y-1 transition-all'/>
                </li>
                <li className='cursor-pointer'>
                    <Youtube className='w-4 md:w-5 lg:w-6 h-4 md:h-5 lg:h-6 hover:text-sky-600 hover:translate-y-1 transition-all'/>
                </li>
                <li className='cursor-pointer'>
                    <InstagramIcon className='w-4 md:w-5 lg:w-6 h-4 md:h-5 lg:h-6 hover:text-sky-600 hover:translate-y-1 transition-all'/>
                </li>
                <li className='cursor-pointer'>
                    <Twitter className='w-4 md:w-5 lg:w-6 h-4 md:h-5 lg:h-6 hover:text-sky-600 hover:translate-y-1 transition-all'/>
                </li>
            </ul>
            </div>
            <div className='basis-2/3 grid grid-cols-2 lg:grid-cols-4 pt-8 lg:pt-0 lg:ps-8'>
            {footerColumns.map((col,index)=>(
                <article key={index} className='flex capitalize flex-col md:text-center lg:text-start'>
                    <h2 className='font-bold lg:text-lg text-slate-100 mb-6'>
                        {col.title}
                    </h2>
                    <ul>
                        {col.links.map((link,index)=>(
                            <li className='font-mono pb-3 hover:text-sky-600 hover:ps-1 transition-all cursor-pointer' key={index}>
                                {link}
                            </li>
                        ))}
                    </ul>
                </article>
            ))}
            </div>
        </div>
        {/* links */}
        {/* copyright */}
        <div className='container border-t border-slate-700'>
            <p className='pt-4 capitalize text-center lg:text-start'>
                {`@${currentYear} ocean, inc. all right resrved`}
            </p>

        </div>
        {/* copyright */}
    </footer>
  )
}

export default Footer