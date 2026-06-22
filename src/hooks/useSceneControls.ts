"use client";
import { useRef, useState, useEffect } from "react";
import { useScroll, useSpring } from "framer-motion";
export function useSceneControls() {
  const {scrollYProgress}=useScroll();
  const smoothed=useSpring(scrollYProgress,{stiffness:80,damping:28});
  const [scrollProgress,setScrollProgress]=useState(0);
  const [mouse,setMouse]=useState({x:0,y:0});
  const target=useRef({x:0,y:0});
  const rafRef=useRef<number>(0);
  useEffect(()=>smoothed.on("change",setScrollProgress),[smoothed]);
  useEffect(()=>{
    const onMove=(e:MouseEvent)=>{
      target.current.x=(e.clientX/window.innerWidth-0.5)*2;
      target.current.y=(e.clientY/window.innerHeight-0.5)*2;
    };
    window.addEventListener("mousemove",onMove,{passive:true});
    const tick=()=>{
      setMouse(prev=>{
        const nx=prev.x+(target.current.x-prev.x)*0.055;
        const ny=prev.y+(target.current.y-prev.y)*0.055;
        if(Math.abs(nx-prev.x)<0.0001&&Math.abs(ny-prev.y)<0.0001) return prev;
        return {x:nx,y:ny};
      });
      rafRef.current=requestAnimationFrame(tick);
    };
    rafRef.current=requestAnimationFrame(tick);
    return ()=>{ window.removeEventListener("mousemove",onMove); cancelAnimationFrame(rafRef.current); };
  },[]);
  return {scrollProgress,mouseX:mouse.x,mouseY:mouse.y};
}
