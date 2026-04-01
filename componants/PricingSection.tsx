'use client'
import React, { useState } from 'react'
import Heading from './Heading'
import PricingCard from "@/componants/PricingCard";
import { PricingItems } from '@/app/constants/pricing';
import { PricingMode } from '@/.next/types/interfaces';

function PricingSection() {
    const [Mode, setMode] = useState<PricingMode>("monthly")
  return (
    <section id="pricing" className="flex flex-col gap-8 ">
          <Heading title="Find a plan to power your projects  " isCenterd />
          <div className="max-w-[12rem] w-full mx-auto p-1 flex text-base bg-slate-800 rounded-lg ">
            <p className={`basis-1/2 text-center py-2 text-white capitalize font-semibold tracking-wide rounded-lg cursor-pointer ${Mode==="monthly"&&" bg-sky-600"}`} onClick={()=>setMode("monthly")}>Monthly</p>
            <p className={` basis-1/2 text-center py-2 text-white capitalize font-semibold tracking-wide rounded-lg cursor-pointer ${Mode==="annuthly"&&" bg-sky-600"}`} onClick={()=>setMode("annuthly")}>annually</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ">
            {PricingItems.map((item,index)=>(
              <PricingCard key={index} {...item} Mode={Mode}/>
            ))}
          </div>
        </section>
  )
}

export default PricingSection