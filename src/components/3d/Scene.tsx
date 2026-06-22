"use client";

import { Suspense, useState, useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  ContactShadows,
  Preload,
  Stars,
  PerformanceMonitor,
} from "@react-three/drei";
import * as THREE from "three";
import CarModel     from "./CarModel";
import ExplodedView from "./ExplodedView";
import InteriorView from "./InteriorView";

interface KF { p: number; pos: THREE.Vector3; look: THREE.Vector3; fov: number }
const KFRAMES: KF[] = [
  { p:0.00, pos:new THREE.Vector3(-2,3.5,14), look:new THREE.Vector3(0,0.5,0), fov:42 },
  { p:0.06, pos:new THREE.Vector3( 0,2.0, 9), look:new THREE.Vector3(0,0.6,0), fov:38 },
  { p:0.12, pos:new THREE.Vector3( 9,2.5, 0), look:new THREE.Vector3(0,0.5,0), fov:40 },
  { p:0.21, pos:new THREE.Vector3( 0,2.5,-9), look:new THREE.Vector3(0,0.5,0), fov:40 },
  { p:0.30, pos:new THREE.Vector3(-9,2.5, 0), look:new THREE.Vector3(0,0.5,0), fov:40 },
  { p:0.40, pos:new THREE.Vector3( 0,8.0, 4), look:new THREE.Vector3(0,0.0,0), fov:55 },
  { p:0.50, pos:new THREE.Vector3( 3,5.5, 6), look:new THREE.Vector3(0,0.5,0), fov:48 },
  { p:0.65, pos:new THREE.Vector3( 2,3.0, 6), look:new THREE.Vector3(0,0.5,0), fov:42 },
  { p:0.72, pos:new THREE.Vector3(0.8,1.2,1.5), look:new THREE.Vector3(0,0.9,0), fov:65 },
  { p:0.80, pos:new THREE.Vector3(0.8,1.2,1.5), look:new THREE.Vector3(0,0.9,0), fov:65 },
  { p:0.88, pos:new THREE.Vector3(-5,5.0,12), look:new THREE.Vector3(0,0.5,0), fov:44 },
  { p:1.00, pos:new THREE.Vector3( 0,2.5,10), look:new THREE.Vector3(0,0.8,0), fov:38 },
];
function ss(t: number) { return t*t*(3-2*t); }
function evalCam(progress: number) {
  let a=KFRAMES[0], b=KFRAMES[1];
  for (let i=0;i<KFRAMES.length-1;i++) {
    if (progress>=KFRAMES[i].p && progress<=KFRAMES[i+1].p){ a=KFRAMES[i]; b=KFRAMES[i+1]; break; }
  }
  const span=b.p-a.p;
  const t=ss(span===0?0:Math.max(0,Math.min(1,(progress-a.p)/span)));
  return {
    pos:  new THREE.Vector3().lerpVectors(a.pos,b.pos,t),
    look: new THREE.Vector3().lerpVectors(a.look,b.look,t),
    fov:  THREE.MathUtils.lerp(a.fov,b.fov,t),
  };
}

function CameraRig({ progress, mx, my }: { progress:number; mx:number; my:number }) {
  const { camera } = useThree();
  useFrame(() => {
    const { pos, look, fov } = evalCam(progress);
    const inside = progress>0.68 && progress<0.82;
    const ox = inside ? mx*0.05 : mx*0.45;
    const oy = inside ? my*0.02 : my*-0.22;
    camera.position.x += (pos.x+ox - camera.position.x)*0.055;
    camera.position.y += (pos.y+oy - camera.position.y)*0.055;
    camera.position.z += (pos.z    - camera.position.z)*0.055;
    camera.lookAt(look);
    (camera as THREE.PerspectiveCamera).fov += (fov-(camera as THREE.PerspectiveCamera).fov)*0.06;
    camera.updateProjectionMatrix();
  });
  return null;
}

function Lights({ progress, mx }: { progress:number; mx:number }) {
  const inside = progress>0.65 && progress<0.82;
  return (
    <>
      <ambientLight intensity={0.04} color="#102030" />
      <spotLight position={[6+mx*1.5,8,4]} angle={0.28} penumbra={0.9}
        intensity={65+progress*10} color="#f5e8c8" castShadow
        shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0002} />
      <pointLight position={[-5+mx*-2,3,5]} intensity={14+progress*6} color="#3060a0" distance={22} />
      <spotLight position={[-4,5,-6]} angle={0.5} penumbra={1} intensity={45} color="#c9a84c" />
      <pointLight position={[0,0.12,0]} intensity={5} color="#0038ff" distance={5} />
      <pointLight position={[0,-0.4,0]} intensity={3} color="#8060c0" distance={8} />
      {inside && <>
        <pointLight position={[0,0.9, 0.4]} intensity={8} color="#0040ff" distance={3} />
        <pointLight position={[0,0.9,-0.4]} intensity={8} color="#0040ff" distance={3} />
        <pointLight position={[0,-0.1,0.4]} intensity={4} color="#C9A84C" distance={2} />
      </>}
    </>
  );
}

function Particles({ intensity=1 }: { intensity?:number }) {
  const meshRef = useRef<THREE.Points>(null!);
  const geo = useMemo(() => {
    const count=1600;
    const pos=new Float32Array(count*3);
    const col=new Float32Array(count*3);
    for (let i=0;i<count;i++){
      pos[i*3]=(Math.random()-0.5)*28; pos[i*3+1]=(Math.random()-0.5)*16; pos[i*3+2]=(Math.random()-0.5)*16;
      const gold=Math.random()>0.55;
      col[i*3]=gold?0.79:0.05; col[i*3+1]=gold?0.66:0.50; col[i*3+2]=gold?0.30:1.00;
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute("position",new THREE.BufferAttribute(pos,3));
    g.setAttribute("color",   new THREE.BufferAttribute(col,3));
    return g;
  },[]);
  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const arr=meshRef.current.geometry.attributes.position.array as Float32Array;
    for (let i=0;i<arr.length/3;i++){ arr[i*3+1]+=0.003*intensity; if(arr[i*3+1]>8) arr[i*3+1]=-8; }
    meshRef.current.geometry.attributes.position.needsUpdate=true;
    meshRef.current.rotation.y=clock.elapsedTime*0.008;
  });
  return (
    <points ref={meshRef} geometry={geo}>
      <pointsMaterial size={0.025} sizeAttenuation vertexColors transparent
        opacity={0.5*intensity} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI/2,0,0]} receiveShadow>
      <planeGeometry args={[50,50]} />
      <meshStandardMaterial color="#040408" metalness={0.8} roughness={0.2} />
    </mesh>
  );
}

function Inner({ progress, mx, my }: { progress:number; mx:number; my:number }) {
  const showInterior = progress>0.64 && progress<0.83;
  let explodeP=0;
  if      (progress>=0.30 && progress<0.65) explodeP=Math.min(1,(progress-0.30)/0.20);
  else if (progress>=0.65 && progress<0.90) explodeP=Math.max(0,1-(progress-0.65)/0.10);
  const showExplode = explodeP>0.01;
  const showLabels  = progress>0.35 && progress<0.68;
  return (
    <>
      <Environment preset="night" background={false} />
      <Stars radius={80} depth={60} count={2000} factor={2} saturation={0} fade speed={0.25} />
      <Lights progress={progress} mx={mx} />
      <CameraRig progress={progress} mx={mx} my={my} />
      <Suspense fallback={null}>
        <group visible={!showInterior || explodeP>0.05}>
          <CarModel scrollProgress={progress} mouseX={mx} mouseY={my} />
        </group>
        {showExplode && <ExplodedView progress={explodeP} showLabels={showLabels} />}
        {showInterior && <InteriorView visible progress={(progress-0.65)/0.15} />}
      </Suspense>
      <Particles intensity={0.3+progress*0.5} />
      <Ground />
      <ContactShadows position={[0,0.001,0]} opacity={0.6} scale={20} blur={2} far={5} color="#000" />
      <Preload all />
    </>
  );
}

interface SceneProps { scrollProgress?:number; mouseX?:number; mouseY?:number }
export default function Scene({ scrollProgress=0, mouseX=0, mouseY=0 }: SceneProps) {
  const [dpr, setDpr] = useState<[number,number]>([1,1.5]);
  return (
    <Canvas dpr={dpr} shadows
      gl={{ antialias:true, toneMapping:THREE.ACESFilmicToneMapping, toneMappingExposure:0.88, powerPreference:"high-performance" }}
      camera={{ position:[-2,3.5,14], fov:42, near:0.05, far:300 }}
      style={{ position:"fixed", top:0, left:0, width:"100%", height:"100vh", zIndex:1, background:"#000" }}
      performance={{ min:0.5, max:1 }}
    >
      <PerformanceMonitor onDecline={()=>setDpr([1,1])} onIncline={()=>setDpr([1,1.5])} />
      <Inner progress={scrollProgress} mx={mouseX} my={mouseY} />
    </Canvas>
  );
}
