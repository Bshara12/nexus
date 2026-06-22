"use client";
import { useScroll, useSpring, motion } from "framer-motion";
export default function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress,{stiffness:100,damping:30,restDelta:0.001});
  return (
    <motion.div style={{scaleX,position:"fixed",bottom:0,left:0,right:0,height:"1px",
      zIndex:100,originX:0,background:"linear-gradient(90deg,#C9A84C,#00D4FF,#C9A84C)"}} />
  );
}
