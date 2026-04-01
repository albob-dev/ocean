import Button from "@/componants/Button";
import Heading from "@/componants/Heading";
import { ArrowRightCircle, MoveRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { client } from "./constants/client";
import { features, FeaturesBlook } from "./constants/features";
import FeatureCard from "@/componants/FeatureCard";
import FeatureBlook from "@/componants/FeatureBlook";
import PricingSection from "@/componants/PricingSection";
import { testmonials } from "./constants/testmonial";
import TestmonialCard from "@/componants/TestmonialCard";



export default function Home() {
  return (
    <>
    <main className="overflow-hidden pt-24 lg:pt-28 antialiased">
      <div className="relative container ">
        <Image src="/bg.png" width={1920} height={1080} alt="test" className="absolute -z-50 w-full min-h-screen md:max-h-[670px] md:h-full lg:min-h-screen  -top-20 left-0 opacity-10"/>
        {/* home section */}
        <section id="home" className="relative ">
          <figure className="bubble w-96 lg:w-52 h-96 bg-indigo-600 top-16 left-40"/>
          <figure className="bubble w-96 lg:w-43 h-96 bg-sky-600 bottom-16 -rigth-20 md:bottom-44 md:rigth-20"/>
          <div className="flex flex-col text-center space-y-12 items-center">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 capitalize border border-slate-700 py-1  text-xs rounded-3xl cursor-pointer hover:border-sky-500 hover:bg-slate-800 transition-all">
              new features is now avilable.
              <ArrowRightCircle className="inline ml-1 w-4 h-4 "/>
            </div>
            <Heading title= "A CRM Dashboard for Engineering Teams "/>
            <p className="max-w-200 leading-normal sm:text-lg sm:leading-8">
              Boost engineering teams productivity with Ocean CRM Dashboard that Stremlines project management, Collaboration,and data-driven decision-making
            </p>
            <div className="flex items-center gap-4">
              <Button variant="primery">get started <MoveRight className="w-4 h-4"/></Button>
              <Link href="#pricing"><Button variant="outline">View Pricing</Button></Link>
            </div>

          </div>
          <Image src="/Hero-image.svg" width={670} height={370} alt="banner" className="mx-auto shadow-xl mt-5"/>
        </section>
        {/* homesection */}
        {/* lients section */}
        <section id="client" className="max-w-[62rem] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-12 gap-y-4">
          {client.map((client, index)=> (
            <Image key={index} src={client.imageUrl} width={120} height={80} alt={client.alt} className="w-40 md:w-full mx-auto"/>
          ))}
        </section>
        {/* lients section */}
        {/* Features section */}
        <section id="features" className="flex flex-col gap-y-12 ma:gap-y-20 lg:gap-y-28 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* part1 */}
          <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center gap-12 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Image src="/bg2.png" width={1920} height={1080} alt="scond banner" className="absolute -z-50 w-full top-0 left-0 opacity-5"/>
            <div className="flex flex-col gap-4 items-center text-center lg:items-start lg:text-start">
              <Heading title="Powerful features to help you manage all your leads."/>
              <p className="lg:max-w-[34rem]  leading-normal sm:text-lg sm:leading-8">
                Apsum dolor sit amet consectetur. Aliquam elementum elementum in ultrices. Dui meacenas ut eros turpis metus morbi aliquet vel 
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-1 gap-4">
              {features.map((feature,index)=> (
                <FeatureCard key={index} title={feature.title} imageUrl={feature.imageUrl} content={feature.content}/>
              ))}
            </div>
          </div>
          {/* part1 */}
          {/* Part 2 */}
          {FeaturesBlook.map((item,index)=> (
            <FeatureBlook key={index} {...item}/>
          ))}
          {/* Part 2 */}
        </section>
        {/* Features section */}
        {/* Pricing section */}
        <PricingSection/>
        {/* Pricing section */}
        {/* test section */}
        <section id="test" className= "flex flex-col gap-8  ">
          <Heading title="Meet our Customers" isCenterd/>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {testmonials.map((testmonial,index)=>(
              <TestmonialCard key={index} {...testmonial}/>
            ))}
          </div>
        </section>
        {/* test section */}
        {/* contact section  */}
        <section id="contact" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-30">
          <div className="bg-slate-800 rounded-lg px-8 lg:px-24 py-8 lg:py-12 flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="flex flex-col gap-4 text-center lg:text-start lg:flex-row">
              <Heading title="Let's try our service one!"/>
              <p className="max-w-[35rem] leading-normal text-lg">
                Experience the power of ocean CRM dashboard for engineering team. boost productivity and streamline collaboration. Get started today
              </p>
              <Button >get started<MoveRight className="w-4 h-4 "/></Button>
            </div>
          </div>
        </section>
        {/* contact section  */}

      </div>

    </main>
    </>
  );
}
