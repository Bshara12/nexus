"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const VERT = /* glsl */`
  varying vec3 vNormal; varying vec3 vViewDir; varying vec2 vUv; varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position,1.0);
    vWorldPos = wp.xyz;
    vNormal   = normalize(mat3(modelMatrix)*normal);
    vViewDir  = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  }
`;
const FRAG = /* glsl */`
  uniform float uTime; uniform vec3 uBase; uniform vec3 uAccent;
  varying vec3 vNormal; varying vec3 vViewDir; varying vec2 vUv; varying vec3 vWorldPos;
  float rand(vec2 s){ return fract(sin(dot(s,vec2(12.9898,78.233)))*43758.5453); }
  float flake(vec2 uv,float sc){
    vec2 i=floor(uv*sc); float r=rand(i);
    return smoothstep(0.1+r*0.3,(0.1+r*0.3)-0.02,length(fract(uv*sc)-0.5))*r;
  }
  void main(){
    float fr=pow(1.0-max(0.0,dot(vNormal,vViewDir)),3.0);
    float f=(flake(vUv,120.0)+flake(vUv*1.3+0.5,80.0)*0.5)*0.8;
    float sh=sin(vWorldPos.x*3.0+uTime*2.0)*0.5+0.5;
    vec3 col=mix(uBase,uAccent,f*sh);
    col=mix(col,vec3(1.0),fr*0.35);
    col+=pow(1.0-max(0.0,dot(vNormal,vViewDir)),4.0)*uAccent*0.25;
    gl_FragColor=vec4(col,1.0);
  }
`;

function Wheel({ position }: { position:[number,number,number] }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({clock})=>{ if(ref.current) ref.current.rotation.x=clock.elapsedTime*-2; });
  return (
    <group ref={ref} position={position} rotation={[0,0,Math.PI/2]}>
      <mesh castShadow>
        <torusGeometry args={[0.38,0.18,16,48]} />
        <meshStandardMaterial color="#111" metalness={0.1} roughness={0.9} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.32,0.32,0.04,40]} />
        <meshPhysicalMaterial color="#ccccdd" metalness={0.95} roughness={0.05} clearcoat={1} />
      </mesh>
      {Array.from({length:5}).map((_,i)=>(
        <mesh key={i} rotation={[0,0,(i/5)*Math.PI*2]}>
          <boxGeometry args={[0.55,0.06,0.03]} />
          <meshPhysicalMaterial color="#b8b8cc" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
      <mesh>
        <cylinderGeometry args={[0.07,0.07,0.05,20]} />
        <meshPhysicalMaterial color="#888898" metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
  );
}

function Body() {
  const matRef = useRef<THREE.ShaderMaterial>(null!);
  const uniforms = useMemo(()=>({
    uTime:{value:0}, uBase:{value:new THREE.Color("#0d0d22")}, uAccent:{value:new THREE.Color("#c9a84c")},
  }),[]);
  useFrame(({clock})=>{ if(matRef.current) matRef.current.uniforms.uTime.value=clock.elapsedTime; });
  const shape = useMemo(()=>{
    const s=new THREE.Shape();
    s.moveTo(-3.2,0); s.lineTo(-3.2,0.3);
    s.bezierCurveTo(-2.8,0.3,-2.5,0.9,-2.0,1.1);
    s.bezierCurveTo(-1.2,1.3,-0.2,1.45,0.5,1.45);
    s.bezierCurveTo(1.2,1.45,2.0,1.35,2.5,1.0);
    s.bezierCurveTo(2.9,0.75,3.1,0.45,3.2,0.3);
    s.lineTo(3.2,0); s.lineTo(-3.2,0); return s;
  },[]);
  return (
    <group>
      <mesh castShadow receiveShadow position={[0,0.3,-0.9]}>
        <extrudeGeometry args={[shape,{depth:1.8,bevelEnabled:true,bevelSize:0.04,bevelThickness:0.04,bevelSegments:3}]} />
        <shaderMaterial ref={matRef} vertexShader={VERT} fragmentShader={FRAG} uniforms={uniforms} />
      </mesh>
      <mesh castShadow position={[0,0.18,0]}>
        <boxGeometry args={[6.4,0.22,1.9]} />
        <meshPhysicalMaterial color="#08081a" metalness={0.3} roughness={0.6} />
      </mesh>
      <mesh position={[3.1,0.12,0]}>
        <boxGeometry args={[0.3,0.06,1.7]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      <group position={[-2.8,1.3,0]}>
        <mesh>
          <boxGeometry args={[0.5,0.05,2.2]} />
          <meshPhysicalMaterial color="#080820" metalness={0.9} roughness={0.1} />
        </mesh>
        {[-1.05,1.05].map(z=>(
          <mesh key={z} position={[0.1,0,z]}>
            <boxGeometry args={[0.06,0.35,0.06]} />
            <meshPhysicalMaterial color="#1a1a30" metalness={0.8} roughness={0.2} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Glass() {
  return (
    <group>
      <mesh position={[1.2,1.1,0]} rotation={[0,0,-0.35]}>
        <boxGeometry args={[1.1,0.65,1.78]} />
        <meshPhysicalMaterial color="#89aacc" transparent opacity={0.32} roughness={0.02} />
      </mesh>
      <mesh position={[-1.55,1.08,0]} rotation={[0,0,0.4]}>
        <boxGeometry args={[0.9,0.52,1.75]} />
        <meshPhysicalMaterial color="#7090b0" transparent opacity={0.28} roughness={0.03} />
      </mesh>
    </group>
  );
}

function HeadLights() {
  return (
    <group>
      {[0.55,-0.55].map(z=>(
        <group key={z}>
          <mesh position={[3.05,0.7,z]}>
            <boxGeometry args={[0.12,0.06,0.6]} />
            <meshBasicMaterial color="#b0d8ff" />
          </mesh>
          <pointLight position={[3.3,0.7,z]} color="#c0e0ff" intensity={2} distance={5} />
        </group>
      ))}
      {[0.55,-0.55].map(z=>(
        <group key={`r${z}`}>
          <mesh position={[-3.1,0.7,z]}>
            <boxGeometry args={[0.06,0.06,0.7]} />
            <meshBasicMaterial color="#ff2222" />
          </mesh>
          <pointLight position={[-3.3,0.7,z]} color="#ff2222" intensity={1} distance={3} />
        </group>
      ))}
    </group>
  );
}

interface Props { scrollProgress?:number; mouseX?:number; mouseY?:number }
export default function CarModel({ scrollProgress=0, mouseX=0, mouseY=0 }: Props) {
  const groupRef = useRef<THREE.Group>(null!);
  const floatRef = useRef<THREE.Group>(null!);
  useFrame(({clock})=>{
    const t=clock.elapsedTime;
    if(floatRef.current) floatRef.current.position.y=Math.sin(t*0.5)*0.06;
    if(groupRef.current){
      groupRef.current.rotation.y+=(mouseX*0.4-groupRef.current.rotation.y)*0.04;
      groupRef.current.rotation.x+=(mouseY*0.07-groupRef.current.rotation.x)*0.04;
      if(scrollProgress>0.1&&scrollProgress<0.35){
        const p=(scrollProgress-0.1)/0.25;
        groupRef.current.rotation.y=THREE.MathUtils.lerp(0,Math.PI*2,p)+mouseX*0.4;
      }
    }
  });
  return (
    <group ref={floatRef}>
      <group ref={groupRef} position={[0,0.38,0]}>
        <Body /><Glass /><HeadLights />
        <Wheel position={[ 2.3,-0.02, 0.95]} />
        <Wheel position={[ 2.3,-0.02,-0.95]} />
        <Wheel position={[-2.0,-0.02, 0.95]} />
        <Wheel position={[-2.0,-0.02,-0.95]} />
      </group>
    </group>
  );
}
