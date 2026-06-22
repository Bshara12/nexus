"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useScroll, useSpring } from "framer-motion";
import Nav                from "@/components/ui/Nav";
import ProgressBar        from "@/components/ui/ProgressBar";
import HeroSection        from "@/components/sections/HeroSection";
import PerformanceSection from "@/components/sections/PerformanceSection";
import { SpecsSection, TechSection, InteriorSection, CTASection } from "@/components/sections";

const Scene = dynamic(() => import("@/components/3d/Scene"), {
  ssr: false,
  loading: () => (
    <div style={{position:"fixed",inset:0,zIndex:1,display:"flex",alignItems:"center",
      justifyContent:"center",background:"#000",flexDirection:"column",gap:"1.5rem"}}>
      <div className="spinner-gold" />
      <p style={{fontFamily:"'Orbitron',monospace",fontSize:"0.6rem",textTransform:"uppercase",
        letterSpacing:"0.45em",color:"rgba(201,168,76,0.55)"}}>
        Loading Experience
      </p>
    </div>
  ),
});

function Footer() {
  return (
    <footer style={{background:"#000",borderTop:"1px solid rgba(255,255,255,0.04)",padding:"2.5rem 2rem"}}>
      <div style={{maxWidth:1000,margin:"0 auto",display:"flex",flexWrap:"wrap",
        alignItems:"center",justifyContent:"space-between",gap:"1.5rem"}}>
        <div style={{fontFamily:"'Orbitron',monospace",fontWeight:900,fontSize:"0.9rem",
          letterSpacing:"0.25em",background:"linear-gradient(135deg,#E8C96A,#C9A84C)",
          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
          NEXUS AUTOMOTIVE
        </div>
        <div style={{display:"flex",gap:"2rem"}}>
          {["Privacy","Legal","Contact","Press"].map(l=>(
            <a key={l} href="#" style={{fontFamily:"Inter,sans-serif",fontSize:"0.65rem",
              textTransform:"uppercase",letterSpacing:"0.2em",color:"rgba(255,255,255,0.25)",
              textDecoration:"none",transition:"color 0.3s"}}
              onMouseEnter={e=>(e.currentTarget.style.color="rgba(255,255,255,0.6)")}
              onMouseLeave={e=>(e.currentTarget.style.color="rgba(255,255,255,0.25)")}>
              {l}
            </a>
          ))}
        </div>
        <p style={{fontFamily:"Inter,sans-serif",fontSize:"0.6rem",letterSpacing:"0.1em",
          color:"rgba(255,255,255,0.15)"}}>
          © 2025 NEXUS AUTOMOTIVE. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness:80, damping:25 });
  const [scrollProg, setScrollProg] = useState(0);
  const [mouse, setMouse]           = useState({ x:0, y:0 });
  const mouseLerp = useRef({ x:0, y:0 });
  const rafId     = useRef<number>(0);

  useEffect(()=>{
    const onMove=(e:MouseEvent)=>{
      mouseLerp.current.x=(e.clientX/window.innerWidth-0.5)*2;
      mouseLerp.current.y=(e.clientY/window.innerHeight-0.5)*2;
    };
    window.addEventListener("mousemove",onMove,{passive:true});
    const tick=()=>{
      setMouse(prev=>({
        x:prev.x+(mouseLerp.current.x-prev.x)*0.06,
        y:prev.y+(mouseLerp.current.y-prev.y)*0.06,
      }));
      rafId.current=requestAnimationFrame(tick);
    };
    rafId.current=requestAnimationFrame(tick);
    return ()=>{
      window.removeEventListener("mousemove",onMove);
      cancelAnimationFrame(rafId.current);
    };
  },[]);

  useEffect(()=>smoothProgress.on("change",setScrollProg),[smoothProgress]);

  return (
    <main style={{position:"relative",minHeight:"100vh",background:"#000",color:"#fff"}}>
      <Suspense fallback={null}>
        <Scene scrollProgress={scrollProg} mouseX={mouse.x} mouseY={mouse.y} />
      </Suspense>
      <div style={{position:"relative",zIndex:10}}>
        <ProgressBar />
        <Nav />
        <HeroSection />
        <div style={{height:"100vh",pointerEvents:"none"}} aria-hidden />
        <SpecsSection />
        <div style={{height:"25vh",pointerEvents:"none"}} aria-hidden />
        <TechSection />
        <div style={{height:"15vh",pointerEvents:"none"}} aria-hidden />
        <InteriorSection />
        <PerformanceSection />
        <CTASection />
        <Footer />
      </div>
    </main>
  );
}
