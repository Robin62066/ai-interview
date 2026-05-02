import BentoCard from "@/components/BentoCard";
import { CodeDemo } from "@/components/demo-components-animate-code";
import { StarsBackgroundDemo } from "@/components/demo-components-backgrounds-stars";
import { GoldTitle, GrayTitle, SectionHeading, SectionLable } from "@/components/reusables";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AVATARS, LOGOS } from "@/lib/data";
import { Bot } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
  
   <div className="bg-black overflow-x-hidden">

     {/* hero */}
      <section className="pt-28 sm:pt-32 relative min-h-screen grid grid-cols-1
      lg:grid-cols-5 px-4 sm:px-8 pb-20 overflow-hidden">
        <StarsBackgroundDemo />
        <div className="col-span-full lg:col-span-3 flex-col item-center justify-center text-center lg:rotate-1">
          <Badge variant="gold">Powered By AI -Now in Beta</Badge>
          <h1 className="font-serif relative text-2xl sm:text-3xl lg:text-4xl tracking-tighter max-w-4xl">
            <GrayTitle>Ace Your next interview</GrayTitle>
            <br />
            <GoldTitle>with real experts</GoldTitle>
          </h1>
          <p className="font-serif relative text-sm sm:text-base md:text-lg text-stone-400 max-w-4xl mt-6 loading-relaxed">
            Book 1:1 Mock interviews with senior engineers from top companies.
            Get AI-powered feedback, role-specific questions, and the confidence to land your dream job.
          </p>
          <div className="relative flex justify-center gap-2 sm:gap-4 mt-10 sm:w-auto">
            <Link href="/onbording">
            <Button variant="gold" size="hero">
              Get Started
            </Button>
            </Link>
            <Link href="/explore">
            <Button variant="outline" size="hero">
            Browse Interviews 
            </Button>
            </Link>
          </div>
          <div className="relative flex items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-16  max-w-4xl">
            <div className="flex">
              {AVATARS.map((av,i)=>(
              <div 
                key={i}
                className={`w-8 h-8 rounded-full border border-[#0z0z0b] overflow-hidden ${i>0 ? "-ml-2" : ""}`}
              >
                <Image src={av.src} alt="user avatar" width={32} height={32} className="w-full h-full object-cover" />
              </div>
            ))}
            </div>

            <p className="text-stone-500 text-center sm:text-left">

              <strong className="text-stone-400 font-medium">
                  2,400+ engineers
              </strong>{" "}
               cracked FAANG interview via Perpt
            </p>
            
          </div>
        </div>
        <div className="col-span-full lg:col-span-2 flex item-center justify-center lg:justify-start mt-12 lg:mt-0 lg:rotate-3">
          <CodeDemo duration={10000} writing />
        </div>
      </section>

      <section className="relative z-10 border-y border-white/10 py-14">
            <p className="text-center text-xs font-medium text-stone-600 tracking-widest uppercase mb-8">Interview landed roles at</p>
            <div className="flex flex-wrap items-center justify-center gap-24 px-6">
              {LOGOS.map((l)=>(
                <Image key={l.alt} src={l.src} alt={l.alt} width={50} height={50} className="h-6 w-auto opacity-60 grayscale"/>
              ))}
            </div>
      </section>

      <section className="relative z-10 py-28 max-w-5xl mx-auto px-6">
              <div className="text-center mb-16">
                <SectionLable>Features</SectionLable>
                <SectionHeading gray="Everything you need," gold="nothing you don't" />
              </div>
              <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-7">
                    <BentoCard 
                    icon={<Bot size={20} className="text-amber-400"/>} 
                    title={<GrayTitle>AI Questions Generator</GrayTitle>}
                    desc="Interview get a live AI co-pilot generator role-specific questions on demand - system design, behavioral, DSA- all tailored to the candidate's level."
                    >

                    </BentoCard>
                  </div>
              </div>
      </section>
    </div>
  );
}
