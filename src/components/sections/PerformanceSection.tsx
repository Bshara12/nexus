"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Speedometer from "@/components/ui/Speedometer";
import { SectionHeader, Reveal } from "./index";
const BARS=[
  {label:"0 – 100 km/h",value:95,note:"1.8 sec"},
  {label:"0 – 200 km/h",value:78,note:"4.1 sec"},
  {label:"0 – 300 km/h",value:58,note:"9.8 sec"},
];
export default function PerformanceSection() {
  const sectionRef=useRef<HTMLElement>(null!);
  const inView=useInView(sectionRef,{once:true,margin:"-15% 0px"});
  return (
    <section ref={sectionRef} id="performance" style={{position:"relative",padding:"12rem 1.5rem",
      background:"#00000000",overflow:"hidden"}}>
      <div style={{pointerEvents:"none",position:"absolute",inset:0,display:"flex",
        alignItems:"center",justifyContent:"center"}}>
        <div style={{height:600,width:600,borderRadius:"50%",
          background:"radial-gradient(circle,rgba(0,212,255,0.04) 0%,transparent 70%)",filter:"blur(40px)"}} />
      </div>
      <div style={{position:"relative",maxWidth:900,margin:"0 auto"}}>
        <SectionHeader eyebrow="Performance" title={<>Acceleration<br/>Redefined</>} />
        <Reveal delay={0.3}>
          <div style={{marginTop:"4rem",display:"flex",justifyContent:"center"}}>
            <Speedometer />
          </div>
        </Reveal>
        <Reveal delay={0.5}>
          <div style={{marginTop:"4rem",display:"flex",flexDirection:"column",gap:"1.25rem"}}>
            {BARS.map(bar=>(
              <div key={bar.label} style={{display:"flex",alignItems:"center",gap:"1.5rem"}}>
                <span style={{width:140,textAlign:"right",fontFamily:"Inter,sans-serif",
                  fontSize:"0.75rem",color:"rgba(255,255,255,0.4)"}}>{bar.label}</span>
                <div style={{position:"relative",height:1,flex:1,background:"rgba(255,255,255,0.08)"}}>
                  <motion.div style={{position:"absolute",left:0,top:0,height:"100%",
                    background:"linear-gradient(90deg,#C9A84C,#00D4FF)"}}
                    initial={{width:"0%"}}
                    animate={inView?{width:`${bar.value}%`}:{}}
                    transition={{duration:2.2,delay:1,ease:[0.16,1,0.3,1]}} />
                </div>
                <span style={{width:56,fontFamily:"'Orbitron',monospace",fontSize:"0.75rem",
                  color:"#C9A84C"}}>{bar.note}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
