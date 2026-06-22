"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function Speedometer() {
  const wrapRef=useRef<HTMLDivElement>(null!);
  const canvasRef=useRef<HTMLCanvasElement>(null!);
  const inView=useInView(wrapRef,{once:false,margin:"-20% 0px"});
  const [speed,setSpeed]=useState(0);
  const [gforce,setGforce]=useState(0);
  const [power,setPower]=useState(0);
  const [busy,setBusy]=useState(false);

  const draw=(spd:number)=>{
    const canvas=canvasRef.current; if(!canvas) return;
    const ctx=canvas.getContext("2d")!;
    const W=300,H=300,cx=150,cy=150,r=115;
    canvas.width=W; canvas.height=H; ctx.clearRect(0,0,W,H);
    const start=Math.PI*0.75,end=Math.PI*2.25,range=end-start;
    const pct=spd/420;
    const col=pct<0.3?"#00D4FF":pct<0.7?"#C9A84C":"#ff6644";
    ctx.beginPath(); ctx.arc(cx,cy,r-8,start,end);
    ctx.strokeStyle="rgba(255,255,255,0.05)"; ctx.lineWidth=14; ctx.lineCap="round"; ctx.stroke();
    if(pct>0){
      ctx.beginPath(); ctx.arc(cx,cy,r-8,start,start+range*pct);
      ctx.strokeStyle=col; ctx.lineWidth=14; ctx.lineCap="round";
      ctx.shadowBlur=18; ctx.shadowColor=col; ctx.stroke(); ctx.shadowBlur=0;
    }
    for(let i=0;i<=14;i++){
      const a=start+(range/14)*i; const major=i%2===0;
      ctx.beginPath();
      ctx.moveTo(cx+Math.cos(a)*(r-(major?28:22)),cy+Math.sin(a)*(r-(major?28:22)));
      ctx.lineTo(cx+Math.cos(a)*(r-14),cy+Math.sin(a)*(r-14));
      ctx.strokeStyle=major?"rgba(255,255,255,0.5)":"rgba(255,255,255,0.18)";
      ctx.lineWidth=major?2:1; ctx.stroke();
      if(major){
        ctx.fillStyle="rgba(255,255,255,0.28)";
        ctx.font="bold 8px 'Orbitron',monospace"; ctx.textAlign="center"; ctx.textBaseline="middle";
        ctx.fillText(String(Math.round((i/14)*420)),cx+Math.cos(a)*(r-40),cy+Math.sin(a)*(r-40));
      }
    }
    const na=start+range*pct;
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(na);
    ctx.beginPath(); ctx.moveTo(-10,0); ctx.lineTo(r-32,-2); ctx.lineTo(r-26,0); ctx.lineTo(r-32,2); ctx.closePath();
    ctx.fillStyle="#fff"; ctx.shadowBlur=10; ctx.shadowColor="#fff"; ctx.fill(); ctx.shadowBlur=0;
    ctx.beginPath(); ctx.arc(0,0,9,0,Math.PI*2);
    ctx.fillStyle="#C9A84C"; ctx.shadowBlur=18; ctx.shadowColor="#C9A84C"; ctx.fill(); ctx.shadowBlur=0;
    ctx.restore();
    ctx.fillStyle="#fff"; ctx.font="bold 38px 'Orbitron',monospace";
    ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(String(Math.round(spd)),cx,cy+8);
    ctx.fillStyle="rgba(255,255,255,0.35)"; ctx.font="10px Inter,sans-serif"; ctx.fillText("KM/H",cx,cy+30);
    ctx.fillStyle="rgba(201,168,76,0.6)"; ctx.font="bold 8px 'Orbitron',monospace"; ctx.fillText("NEXUS GT-X1",cx,cy+50);
  };

  useEffect(()=>{
    if(!inView||busy) return;
    let id:number; let t=0;
    const anim=()=>{ t+=0.008; const v=18+Math.sin(t*2)*6;
      setSpeed(Math.round(v)); setGforce(parseFloat((v*0.004).toFixed(1))); setPower(Math.round(v*1.8));
      draw(v); id=requestAnimationFrame(anim); };
    id=requestAnimationFrame(anim); return ()=>cancelAnimationFrame(id);
  },[inView,busy]);

  const launch=()=>{
    if(busy) return; setBusy(true);
    const dur=4000,t0=performance.now();
    const go=(now:number)=>{
      const p=Math.min(1,(now-t0)/dur);
      const ease=p<0.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
      const v=ease*420;
      setSpeed(Math.round(v)); setGforce(parseFloat((ease*3.2).toFixed(1))); setPower(Math.round(ease*880));
      draw(v);
      if(p<1) requestAnimationFrame(go);
      else setTimeout(()=>{
        const t1=performance.now();
        const back=(n:number)=>{
          const p2=Math.min(1,(n-t1)/2500); const v2=420*(1-p2);
          setSpeed(Math.round(v2)); setGforce(parseFloat((3.2*(1-p2)).toFixed(1))); setPower(Math.round(880*(1-p2)));
          draw(v2); if(p2<1) requestAnimationFrame(back); else setBusy(false);
        }; requestAnimationFrame(back);
      },800);
    }; requestAnimationFrame(go);
  };

  return (
    <div ref={wrapRef} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"2rem"}}>
      <canvas ref={canvasRef} width={300} height={300} style={{width:300,height:300}} />
      <div style={{display:"flex",gap:"3rem"}}>
        {[{label:"km/h",val:speed,color:"#00D4FF"},{label:"G-Force",val:gforce,color:"#C9A84C"},
          {label:"kW Output",val:power,color:"#00D4FF"}].map(({label,val,color})=>(
          <div key={label} style={{textAlign:"center"}}>
            <div style={{fontFamily:"'Orbitron',monospace",fontSize:"2.8rem",fontWeight:700,
              background:`linear-gradient(135deg,#fff 0%,${color} 100%)`,
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
              {val}
            </div>
            <p style={{marginTop:"0.25rem",fontFamily:"Inter,sans-serif",fontSize:"0.65rem",
              textTransform:"uppercase",letterSpacing:"0.2em",color:"rgba(255,255,255,0.35)"}}>
              {label}
            </p>
          </div>
        ))}
      </div>
      <button onClick={launch} disabled={busy}
        style={{padding:"1rem 2.5rem",fontFamily:"'Orbitron',monospace",fontSize:"0.72rem",
          fontWeight:700,textTransform:"uppercase",letterSpacing:"0.2em",
          background:busy?"#333":"#C9A84C",color:busy?"#888":"#000",
          border:"none",cursor:busy?"not-allowed":"pointer",transition:"all 0.3s"}}
        onMouseEnter={e=>{ if(!busy) e.currentTarget.style.background="#fff"; }}
        onMouseLeave={e=>{ if(!busy) e.currentTarget.style.background="#C9A84C"; }}>
        {busy?"LAUNCHING...":"LAUNCH SIMULATION"}
      </button>
    </div>
  );
}
