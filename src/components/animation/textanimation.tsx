"use client";

import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";

type Props = {
  text: string;
  className?: string;
};

export default function TextAnimation({
  text,
  className = "",
}: Props) {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  const words = text.split(" ");

  if (isMobile) {
    return (
      <div className={className}>
        {text}
      </div>
    );
  }

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.095,
      }
    }
  };

  const word = {
    hidden: {
      opacity: 0,
      y: 8,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        // ease: [1.33, 1, 0.68, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.4,
      }}
    >
      {words.map((w, index) => (
        <motion.span
          key={index}
          variants={word}
          className="mr-2 inline-block"
        >
          {w}
        </motion.span>
      ))}
    </motion.div>
  );
}