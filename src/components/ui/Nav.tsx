"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
const LINKS=[
  {label:"Design",href:"#specs"},{label:"Performance",href:"#performance"},
  {label:"Technology",href:"#tech"},{label:"Interior",href:"#interior"},
  {label:"Configure",href:"#configure"},
];
export default function Nav() {
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{
    const fn=()=>setScrolled(window.scrollY>60);
    window.addEventListener("scroll",fn,{passive:true});
    return ()=>window.removeEventListener("scroll",fn);
  },[]);
  return (
    <motion.nav initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}}
      transition={{delay:0.5,duration:0.8}}
      style={{position:"fixed",inset:"0 0 auto",zIndex:50,display:"flex",
        alignItems:"center",justifyContent:"space-between",padding:"1.5rem 3rem",
        background:scrolled?"rgba(0,0,0,0.75)":"linear-gradient(to bottom,rgba(0,0,0,0.6),transparent)",
        backdropFilter:scrolled?"blur(16px)":"none",
        borderBottom:scrolled?"1px solid rgba(255,255,255,0.04)":"none",
        transition:"all 0.4s ease"}}>
      <div style={{fontFamily:"'Orbitron',monospace",fontSize:"1.1rem",fontWeight:900,
        letterSpacing:"0.3em",background:"linear-gradient(135deg,#E8C96A,#C9A84C)",
        WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
        NEXUS
      </div>
      <div style={{display:"flex",gap:"2.5rem"}}>
        {LINKS.map(l=>(
          <a key={l.label} href={l.href} style={{fontFamily:"Inter,sans-serif",fontSize:"0.72rem",
            textTransform:"uppercase",letterSpacing:"0.15em",color:"rgba(255,255,255,0.5)",
            textDecoration:"none",transition:"color 0.3s"}}
            onMouseEnter={e=>(e.currentTarget.style.color="#fff")}
            onMouseLeave={e=>(e.currentTarget.style.color="rgba(255,255,255,0.5)")}>
            {l.label}
          </a>
        ))}
      </div>
      <button style={{fontFamily:"'Orbitron',monospace",fontSize:"0.65rem",textTransform:"uppercase",
        letterSpacing:"0.2em",color:"#C9A84C",background:"transparent",
        border:"1px solid rgba(201,168,76,0.4)",padding:"0.5rem 1.25rem",cursor:"pointer",
        transition:"all 0.3s"}}
        onMouseEnter={e=>{e.currentTarget.style.borderColor="#C9A84C";e.currentTarget.style.color="#fff"}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(201,168,76,0.4)";e.currentTarget.style.color="#C9A84C"}}>
        Order Now
      </button>
    </motion.nav>
  );
}
