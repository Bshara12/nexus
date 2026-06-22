"use client";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
export default function HeroSection() {
  const sectionRef=useRef<HTMLElement>(null!);
  const eyebrowRef=useRef<HTMLDivElement>(null!);
  const titleRef=useRef<HTMLDivElement>(null!);
  const subRef=useRef<HTMLDivElement>(null!);
  const {scrollYProgress}=useScroll({target:sectionRef,offset:["start start","end start"]});
  const opacity=useTransform(scrollYProgress,[0,0.6],[1,0]);
  const translateY=useTransform(scrollYProgress,[0,0.6],[0,-60]);
  useEffect(()=>{
    [eyebrowRef.current,titleRef.current,subRef.current].forEach((el,i)=>{
      if(!el) return;
      el.style.transition=`opacity 1s ease ${0.8+i*0.35}s,transform 1s ease ${0.8+i*0.35}s,filter 1s ease ${0.8+i*0.35}s`;
      requestAnimationFrame(()=>{ el.style.opacity="1"; el.style.transform="translateY(0)"; el.style.filter="blur(0)"; });
    });
  },[]);
  return (
    <section ref={sectionRef} style={{position:"relative",display:"flex",height:"100vh",
      width:"100%",alignItems:"flex-end",justifyContent:"center",paddingBottom:"8rem",pointerEvents:"none"}}>
      <motion.div style={{opacity,y:translateY,textAlign:"center",zIndex:10,padding:"0 1.5rem",
        width:"100%",maxWidth:1000,margin:"0 auto"}}>
        <div ref={eyebrowRef} style={{opacity:0,transform:"translateY(25px)",filter:"blur(6px)",
          marginBottom:"1.5rem",fontFamily:"'Orbitron',monospace",fontSize:"0.65rem",
          textTransform:"uppercase",letterSpacing:"0.4em",color:"#C9A84C"}}>
          The Future. Engineered.
        </div>
        <div ref={titleRef} style={{opacity:0,transform:"translateY(50px)",filter:"blur(8px)"}}>
          <h1 style={{fontFamily:"'Orbitron',monospace",fontWeight:900,lineHeight:0.85,
            letterSpacing:"-0.02em",margin:0}}>
            <span style={{display:"block",fontSize:"clamp(4rem,12vw,10rem)",
              background:"linear-gradient(135deg,#fff 0%,rgba(255,255,255,0.6) 100%)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
              NEXUS
            </span>
            <span style={{display:"block",fontSize:"clamp(3rem,9vw,8rem)",
              background:"linear-gradient(135deg,#E8C96A 0%,#C9A84C 60%,#8B7035 100%)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
              GT-X1
            </span>
          </h1>
        </div>
        <div ref={subRef} style={{opacity:0,transform:"translateY(20px)",filter:"blur(4px)",
          marginTop:"1.5rem",fontFamily:"Inter,sans-serif",fontSize:"0.85rem",
          textTransform:"uppercase",letterSpacing:"0.25em",color:"rgba(255,255,255,0.4)"}}>
          Hypercar 2025 &nbsp;·&nbsp; 1200 HP &nbsp;·&nbsp; 0–100 in 1.8 sec
        </div>
        <motion.div initial={{scaleX:0}} animate={{scaleX:1}}
          transition={{delay:2.5,duration:1.5,ease:"easeOut"}}
          style={{margin:"2rem auto 0",height:"1px",maxWidth:280,
            background:"linear-gradient(90deg,transparent,#C9A84C,transparent)",transformOrigin:"center"}} />
      </motion.div>
      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:3.2,duration:1}}
        style={{position:"absolute",bottom:"2.5rem",left:"50%",transform:"translateX(-50%)",
          display:"flex",flexDirection:"column",alignItems:"center",gap:"0.5rem"}}>
        <span style={{fontFamily:"Inter,sans-serif",fontSize:"0.6rem",textTransform:"uppercase",
          letterSpacing:"0.35em",color:"rgba(255,255,255,0.3)"}}>Scroll to Explore</span>
        <motion.div animate={{y:[0,8,0]}} transition={{duration:2,repeat:Infinity,ease:"easeInOut"}}
          style={{width:"1px",height:"44px",background:"linear-gradient(to bottom,rgba(255,255,255,0.3),transparent)"}} />
      </motion.div>
    </section>
  );
}
