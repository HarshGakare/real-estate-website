"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { useMediaQuery } from "react-responsive";

type SectionRevealProps = {
  children: ReactNode;
  className?: string;
  initialX?: number;
  initialY?: number;
  duration?: number;
  delay?: number;
  once?: boolean;
  amount?: number;
};

export default function SectionAnimation({
  children,
  className = "",
  initialX = 0,
  initialY = 0,
  duration = 1.6,
  delay = 0.6,
  once = true,
  amount = 0.3,
}: SectionRevealProps) {

  const isMobile = useMediaQuery({ maxWidth: 767 });

  if (isMobile) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        x: initialX,
        y: initialY,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once,
        amount,
      }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}