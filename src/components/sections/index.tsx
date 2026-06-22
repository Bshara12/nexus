"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function Reveal({ children, delay=0, style={} }: {
  children: React.ReactNode; delay?: number; style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null!);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  return (
    <motion.div ref={ref} style={style}
      initial={{ opacity:0, y:50, filter:"blur(10px)" }}
      animate={inView ? { opacity:1, y:0, filter:"blur(0px)" } : {}}
      transition={{ duration:0.9, ease:[0.16,1,0.3,1], delay }}>
      {children}
    </motion.div>
  );
}

export function SectionHeader({ eyebrow, title, body }: {
  eyebrow: string; title: React.ReactNode; body?: string;
}) {
  return (
    <div style={{textAlign:"center"}}>
      <Reveal>
        <p style={{marginBottom:"1rem",fontFamily:"'Orbitron',monospace",fontSize:"0.65rem",
          textTransform:"uppercase",letterSpacing:"0.4em",color:"#C9A84C"}}>
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 style={{fontFamily:"'Orbitron',monospace",fontWeight:700,lineHeight:1.1,margin:"0 0 1rem",
          fontSize:"clamp(2.5rem,6vw,5rem)",
          background:"linear-gradient(135deg,#fff 0%,rgba(255,255,255,0.65) 100%)",
          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
          {title}
        </h2>
      </Reveal>
      {body && (
        <Reveal delay={0.2}>
          <p style={{maxWidth:560,margin:"0 auto",fontFamily:"Inter,sans-serif",fontSize:"1rem",
            fontWeight:300,lineHeight:1.8,color:"rgba(255,255,255,0.45)"}}>
            {body}
          </p>
        </Reveal>
      )}
    </div>
  );
}

const SPECS = [
  { value:"1200", unit:"HP",   label:"Peak Power"   },
  { value:"1.8",  unit:"sec",  label:"0 – 100 km/h" },
  { value:"420",  unit:"km/h", label:"Top Speed"    },
  { value:"850",  unit:"km",   label:"Range"        },
];

export function SpecsSection() {
  return (
    <section id="specs" style={{position:"relative",padding:"12rem 1.5rem",background:"#05050700"}}>
      <div style={{maxWidth:1000,margin:"0 auto"}}>
        <SectionHeader eyebrow="Raw Numbers" title={<>Beyond<br/>Physics</>}
          body="Every number tells a story of obsession. Every detail crafted at the atomic level." />
        <div style={{marginTop:"5rem",display:"grid",gridTemplateColumns:"repeat(2,1fr)",
          gap:1,border:"1px solid rgba(255,255,255,0.04)"}}>
          {SPECS.map((s,i)=>(
            <Reveal key={s.label} delay={i*0.1}>
              <div style={{textAlign:"center",padding:"3rem 2rem",
                border:"1px solid rgba(255,255,255,0.04)",background:"rgba(255,255,255,0.02)",
                transition:"background 0.3s",cursor:"default"}}
                onMouseEnter={e=>(e.currentTarget.style.background="rgba(255,255,255,0.04)")}
                onMouseLeave={e=>(e.currentTarget.style.background="rgba(255,255,255,0.02)")}>
                <div style={{fontFamily:"'Orbitron',monospace",fontWeight:700,fontSize:"3.5rem",
                  lineHeight:1,background:"linear-gradient(135deg,#fff 0%,#C9A84C 100%)",
                  WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
                  {s.value}
                  <span style={{marginLeft:4,fontSize:"1.2rem",color:"#C9A84C",
                    WebkitTextFillColor:"#C9A84C"}}>{s.unit}</span>
                </div>
                <p style={{marginTop:"1rem",fontFamily:"Inter,sans-serif",fontSize:"0.65rem",
                  textTransform:"uppercase",letterSpacing:"0.2em",color:"rgba(255,255,255,0.35)"}}>
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const TECH = [
  { n:"01", icon:"⚡", title:"Tri-Motor AWD",     desc:"Three permanent magnet motors with microsecond torque vectoring to each wheel." },
  { n:"02", icon:"🔋", title:"Solid-State Core",  desc:"120 kWh solid-state pack with 800V architecture enabling 350 kW DC fast charging." },
  { n:"03", icon:"🌀", title:"Active Aero AI",    desc:"AI-driven aerodynamic surfaces adjusting 1,000 times per second in real time." },
  { n:"04", icon:"🦾", title:"Magnetic Ride",     desc:"Electromagnetic suspension with 0.5 ms response, reading road surface 200× per second." },
  { n:"05", icon:"💻", title:"Neural Drive Core", desc:"128 TOPS onboard AI processor orchestrating every vehicle system with zero latency." },
  { n:"06", icon:"🔥", title:"Carbon Monocoque",  desc:"Carbon-titanium hybrid chassis at 180 kg with F1-derived active safety cell." },
];

export function TechSection() {
  return (
    <section id="tech" style={{position:"relative",padding:"12rem 1.5rem",background:"#05050700"}}>
      <div style={{maxWidth:1000,margin:"0 auto"}}>
        <SectionHeader eyebrow="Engineering" title={<>Anatomy of<br/>Perfection</>}
          body="Each component perfected through 10,000+ hours of CFD simulation and track validation." />
        <div style={{marginTop:"5rem",display:"grid",
          gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:1}}>
          {TECH.map((t,i)=>(
            <Reveal key={t.n} delay={i*0.08}>
              <div style={{position:"relative",overflow:"hidden",padding:"2.5rem",
                border:"1px solid rgba(255,255,255,0.04)",background:"rgba(255,255,255,0.02)",
                transition:"background 0.3s"}}
                onMouseEnter={e=>{
                  e.currentTarget.style.background="rgba(255,255,255,0.04)";
                  (e.currentTarget.querySelector(".tline") as HTMLElement).style.opacity="1";
                }}
                onMouseLeave={e=>{
                  e.currentTarget.style.background="rgba(255,255,255,0.02)";
                  (e.currentTarget.querySelector(".tline") as HTMLElement).style.opacity="0";
                }}>
                <div className="tline" style={{position:"absolute",inset:"0 0 auto",height:1,
                  background:"linear-gradient(90deg,transparent,#C9A84C,transparent)",
                  opacity:0,transition:"opacity 0.4s"}} />
                <p style={{marginBottom:"1.5rem",fontFamily:"'Orbitron',monospace",
                  fontSize:"0.6rem",letterSpacing:"0.3em",color:"rgba(255,255,255,0.2)"}}>{t.n}</p>
                <div style={{marginBottom:"1rem",fontSize:"1.5rem",opacity:0.5}}>{t.icon}</div>
                <h3 style={{marginBottom:"0.75rem",fontFamily:"'Orbitron',monospace",
                  fontSize:"0.95rem",fontWeight:700,letterSpacing:"0.05em",color:"#fff"}}>{t.title}</h3>
                <p style={{fontFamily:"Inter,sans-serif",fontSize:"0.85rem",fontWeight:300,
                  lineHeight:1.7,color:"rgba(255,255,255,0.4)"}}>{t.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const INT_FEATS = [
  { icon:"🖥️", title:"Ultra-Wide OLED Cockpit", desc:"4K curved display spanning the entire dashboard with haptic feedback controls" },
  { icon:"🎵", title:"Spatial Audio System",    desc:"21-speaker Burmester 4D surround with active road noise cancellation" },
  { icon:"💺", title:"Racing Memory Seats",     desc:"Carbon-shell seats with 18-point massage and biometric posture adjustment" },
  { icon:"✨", title:"Ambient Atmosphere",       desc:"64-colour ambient lighting with dynamic mood-responsive AI profiles" },
];

export function InteriorSection() {
  return (
    <section id="interior" style={{position:"relative",padding:"12rem 1.5rem",background:"#05050700"}}>
      <div style={{maxWidth:1000,margin:"0 auto"}}>
        <SectionHeader eyebrow="Interior" title={<>The Cockpit<br/>of Tomorrow</>}
          body="A pilot's sanctuary. Every surface purposeful, every material chosen for the serious driver." />
        <div style={{marginTop:"4rem",display:"grid",
          gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:1}}>
          {INT_FEATS.map((f,i)=>(
            <Reveal key={f.title} delay={i*0.1}>
              <div style={{display:"flex",gap:"1.25rem",padding:"2rem 1.5rem",
                border:"1px solid rgba(255,255,255,0.04)",background:"rgba(255,255,255,0.02)",
                transition:"background 0.3s"}}
                onMouseEnter={e=>(e.currentTarget.style.background="rgba(255,255,255,0.04)")}
                onMouseLeave={e=>(e.currentTarget.style.background="rgba(255,255,255,0.02)")}>
                <span style={{fontSize:"1.5rem",opacity:0.4,flexShrink:0,marginTop:2}}>{f.icon}</span>
                <div>
                  <h4 style={{margin:"0 0 0.5rem",fontFamily:"'Orbitron',monospace",
                    fontSize:"0.85rem",fontWeight:700,letterSpacing:"0.05em",color:"#fff"}}>{f.title}</h4>
                  <p style={{margin:0,fontFamily:"Inter,sans-serif",fontSize:"0.8rem",fontWeight:300,
                    lineHeight:1.6,color:"rgba(255,255,255,0.4)"}}>{f.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section id="configure" style={{position:"relative",minHeight:"100vh",display:"flex",
      alignItems:"center",justifyContent:"center",padding:"6rem 1.5rem",overflow:"hidden",
      background:"radial-gradient(ellipse at 50% 100%,#0a0518 0%,#000 55%)"}}>
      <div style={{pointerEvents:"none",position:"absolute",inset:0,display:"flex",
        alignItems:"flex-end",justifyContent:"center",paddingBottom:0}}>
        <div style={{height:400,width:400,borderRadius:"50%",
          background:"radial-gradient(circle,rgba(201,168,76,0.06) 0%,transparent 70%)",filter:"blur(40px)"}} />
      </div>
      <Reveal style={{position:"relative",width:"100%",maxWidth:780}}>
        <div style={{position:"relative",padding:"4rem",textAlign:"center",
          background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.1)",
          backdropFilter:"blur(20px)"}}>
          <div style={{position:"absolute",left:"10%",right:"10%",top:0,height:1,
            background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.5),transparent)"}} />
          <div style={{display:"inline-block",marginBottom:"2rem",padding:"0.4rem 1.5rem",
            fontFamily:"'Orbitron',monospace",fontSize:"0.65rem",textTransform:"uppercase",
            letterSpacing:"0.4em",color:"#C9A84C",border:"1px solid rgba(201,168,76,0.3)"}}>
            Limited Production · 99 Units
          </div>
          <h2 style={{fontFamily:"'Orbitron',monospace",fontWeight:700,lineHeight:1.1,
            fontSize:"clamp(2.5rem,5vw,4rem)",margin:"0 0 1rem",
            background:"linear-gradient(135deg,#fff,rgba(255,255,255,0.7))",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
            Own the<br/>Impossible
          </h2>
          <p style={{maxWidth:420,margin:"0 auto 2.5rem",fontFamily:"Inter,sans-serif",
            fontSize:"1rem",fontWeight:300,lineHeight:1.7,color:"rgba(255,255,255,0.45)"}}>
            The NEXUS GT-X1 represents the apex of automotive achievement.
            Delivery begins Q3 2026. Allocation strictly limited.
          </p>
          <div style={{display:"flex",flexWrap:"wrap",gap:"1rem",justifyContent:"center"}}>
            <button style={{padding:"1rem 2.5rem",fontFamily:"'Orbitron',monospace",fontSize:"0.72rem",
              fontWeight:700,textTransform:"uppercase",letterSpacing:"0.2em",
              background:"#C9A84C",color:"#000",border:"none",cursor:"pointer",transition:"all 0.3s"}}
              onMouseEnter={e=>(e.currentTarget.style.background="#fff")}
              onMouseLeave={e=>(e.currentTarget.style.background="#C9A84C")}>
              Configure Yours ↗
            </button>
            <button style={{padding:"1rem 2.5rem",fontFamily:"'Orbitron',monospace",fontSize:"0.72rem",
              fontWeight:700,textTransform:"uppercase",letterSpacing:"0.2em",
              background:"transparent",color:"#fff",cursor:"pointer",transition:"all 0.3s",
              border:"1px solid rgba(255,255,255,0.25)"}}
              onMouseEnter={e=>(e.currentTarget.style.borderColor="rgba(255,255,255,0.7)")}
              onMouseLeave={e=>(e.currentTarget.style.borderColor="rgba(255,255,255,0.25)")}>
              Request Details
            </button>
          </div>
          <div style={{position:"absolute",left:"10%",right:"10%",bottom:0,height:1,
            background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)"}} />
        </div>
      </Reveal>
    </section>
  );
}
