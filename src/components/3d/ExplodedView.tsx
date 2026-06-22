"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface PartDef {
  id: string; label: string; desc: string;
  origin: [number,number,number]; exploded: [number,number,number];
  geo: () => THREE.BufferGeometry;
  color: string; metalness?: number; roughness?: number;
  emissive?: string; emissiveIntensity?: number;
  rotation?: [number,number,number];
}

const PARTS: PartDef[] = [
  { id:"body",    label:"Carbon Monocoque",   desc:"F1-derived 180 kg chassis",
    origin:[0,0.9,0],      exploded:[0,4,0],
    geo:()=>new THREE.BoxGeometry(6.4,0.9,1.9),
    color:"#0d0d22", metalness:0.9, roughness:0.05 },
  { id:"floor",   label:"Active Diffuser",    desc:"Venturi-effect rear aero",
    origin:[0,0.05,0],     exploded:[0,-2.2,0],
    geo:()=>new THREE.BoxGeometry(6,0.07,1.85),
    color:"#111120" },
  { id:"splitter",label:"Front Splitter",     desc:"700 N downforce at 300 km/h",
    origin:[3.0,0.12,0],   exploded:[5.5,0.12,0],
    geo:()=>new THREE.BoxGeometry(0.45,0.06,1.7),
    color:"#0a0a18" },
  { id:"wing",    label:"Active Rear Wing",   desc:"DRS + 1000 adj/sec AI aero",
    origin:[-2.8,1.3,0],   exploded:[-5,3.5,0],
    geo:()=>new THREE.BoxGeometry(0.5,0.05,2.2),
    color:"#080820", metalness:0.95, roughness:0.05, emissive:"#1a1a40", emissiveIntensity:0.3 },
  { id:"battery", label:"Solid-State Battery",desc:"120 kWh / 800V architecture",
    origin:[0,0.3,0],      exploded:[0,0.3,3.8],
    geo:()=>new THREE.BoxGeometry(3.2,0.36,1.4),
    color:"#001830", metalness:0.7, roughness:0.2, emissive:"#003060", emissiveIntensity:0.8 },
  { id:"mf",      label:"Front Motor",        desc:"400 HP permanent magnet",
    origin:[2.3,0.38,0],   exploded:[5,1.5,2.5],
    geo:()=>new THREE.CylinderGeometry(0.28,0.28,0.55,24),
    color:"#202035", metalness:0.9, roughness:0.1, emissive:"#0040ff", emissiveIntensity:0.5,
    rotation:[Math.PI/2,0,0] as [number,number,number] },
  { id:"mrl",     label:"Rear Motor (L)",     desc:"400 HP — left rear",
    origin:[-2,0.38,0.6],  exploded:[-4.5,1.5,3.2],
    geo:()=>new THREE.CylinderGeometry(0.28,0.28,0.55,24),
    color:"#202035", metalness:0.9, roughness:0.1, emissive:"#0040ff", emissiveIntensity:0.5,
    rotation:[Math.PI/2,0,0] as [number,number,number] },
  { id:"mrr",     label:"Rear Motor (R)",     desc:"400 HP — right rear",
    origin:[-2,0.38,-0.6], exploded:[-4.5,1.5,-3.2],
    geo:()=>new THREE.CylinderGeometry(0.28,0.28,0.55,24),
    color:"#202035", metalness:0.9, roughness:0.1, emissive:"#0040ff", emissiveIntensity:0.5,
    rotation:[Math.PI/2,0,0] as [number,number,number] },
  { id:"wfl",     label:"Wheel FL",           desc:"21″ forged carbon rim",
    origin:[2.3,0.38,0.95],  exploded:[4.5,0.6,3.5],
    geo:()=>new THREE.TorusGeometry(0.38,0.17,12,40),
    color:"#111", rotation:[Math.PI/2,0,0] as [number,number,number] },
  { id:"wfr",     label:"Wheel FR",           desc:"21″ forged carbon rim",
    origin:[2.3,0.38,-0.95], exploded:[4.5,0.6,-3.5],
    geo:()=>new THREE.TorusGeometry(0.38,0.17,12,40),
    color:"#111", rotation:[Math.PI/2,0,0] as [number,number,number] },
  { id:"wrl",     label:"Wheel RL",           desc:"22″ forged carbon rim",
    origin:[-2,0.38,0.95],   exploded:[-4.5,0.6,3.5],
    geo:()=>new THREE.TorusGeometry(0.40,0.18,12,40),
    color:"#111", rotation:[Math.PI/2,0,0] as [number,number,number] },
  { id:"wrr",     label:"Wheel RR",           desc:"22″ forged carbon rim",
    origin:[-2,0.38,-0.95],  exploded:[-4.5,0.6,-3.5],
    geo:()=>new THREE.TorusGeometry(0.40,0.18,12,40),
    color:"#111", rotation:[Math.PI/2,0,0] as [number,number,number] },
  { id:"neural",  label:"Neural Drive Core",  desc:"128 TOPS AI processor",
    origin:[0.5,0.5,0],    exploded:[0.5,4.5,-3],
    geo:()=>new THREE.BoxGeometry(0.4,0.06,0.4),
    color:"#001a10", emissive:"#00ff80", emissiveIntensity:1.2 },
];

function ease(t: number) { return t*t*(3-2*t); }

function Part({ def, progress, showLabel }: { def:PartDef; progress:number; showLabel:boolean }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const geo = useMemo(() => def.geo(), []);
  const e = ease(Math.max(0,Math.min(1,progress)));
  useFrame(() => {
    if (!meshRef.current) return;
    meshRef.current.position.x = THREE.MathUtils.lerp(def.origin[0],def.exploded[0],e);
    meshRef.current.position.y = THREE.MathUtils.lerp(def.origin[1],def.exploded[1],e);
    meshRef.current.position.z = THREE.MathUtils.lerp(def.origin[2],def.exploded[2],e);
  });
  return (
    <mesh ref={meshRef} position={def.origin} rotation={def.rotation??[0,0,0]} castShadow>
      <primitive object={geo} attach="geometry" />
      <meshPhysicalMaterial
        color={def.color} metalness={def.metalness??0.6} roughness={def.roughness??0.3}
        emissive={def.emissive??"#000"} emissiveIntensity={def.emissiveIntensity??0}
        clearcoat={(def.metalness??0)>0.8?1:0} clearcoatRoughness={0.05}
      />
    </mesh>
  );
}

export default function ExplodedView({ progress, showLabels=true }: { progress:number; showLabels?:boolean }) {
  return <group>{PARTS.map(def => <Part key={def.id} def={def} progress={progress} showLabel={showLabels} />)}</group>;
}
