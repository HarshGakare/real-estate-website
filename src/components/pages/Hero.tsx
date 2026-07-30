"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import TextAnimation from "../animation/textanimation";
import SectionAnimation from "../animation/sectionanimation";

export default function HeroSection() {
  const { scrollY } = useScroll();

  const y = useTransform(scrollY, [0, 1000], [0, -180]);

  return (
    <section className="relative sticky top-0 h-screen overflow-hidden ">
      <motion.div
        style={{ y }}
        className="absolute inset-0"
      >
        <Image
          src="/images/Hero.png"
          alt="Hero Background"
          fill
          priority
          className="object-cover object-top"
        />
      </motion.div>

      <div className="absolute inset-0 bg-black/30 z-10" />

    
      <div className="relative z-20 flex h-screen items-center px-6 lg:px-20">
        <div className="max-w-2xl">
          <SectionAnimation className="overflow-hidden" initialY={20} delay={0}>
               <div className="w-fit border-2 border-brass-400 px-3 py-2">
            <p className="text-[12px] uppercase tracking-[0.3em] text-brass-400">
              Find Your Perfect Home
            </p>
          </div>
          </SectionAnimation>
       


            <TextAnimation text="A Place That Feels Like Yours" className="TagText mt-6 text-5xl md:text-7xl text-white"/>
           
         <SectionAnimation initialX={-30}  delay={0.8}>
  <p className="BodyText mt-6 max-w-md text-gray-200">
            Browse verified listings, compare specs side by side, and reach the
            agent directly no middleman, no guesswork.
          </p>
         </SectionAnimation>
        
        </div>
      </div>
    </section>
  );
}