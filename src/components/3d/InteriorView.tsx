"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const SCREEN_VERT = /* glsl */`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
`;
const SCREEN_FRAG = /* glsl */`
  uniform float uTime;
  uniform vec3  uAccent;
  varying vec2  vUv;
  void main() {
    float sl = smoothstep(0.98,1.0,mod(vUv.y+uTime*0.12,1.0))*0.08;
    float wave = smoothstep(0.015,0.0,abs(vUv.y-0.5-sin(vUv.x*20.0+uTime*4.0)*0.08));
    float grid = max(step(0.97,fract(vUv.x*8.0)),step(0.97,fract(vUv.y*5.0)));
    vec3 col = vec3(0,0.05,0.12) + uAccent*(wave*0.8+grid*0.05) + vec3(1)*sl;
    gl_FragColor = vec4(col,1.0);
  }
`;

function Screen({ position, size, accent }: {
  position:[number,number,number]; size:[number,number]; accent:THREE.Color
}) {
  const ref = useRef<THREE.ShaderMaterial>(null!);
  const uniforms = useMemo(()=>({ uTime:{value:0}, uAccent:{value:accent} }),[]);
  useFrame(({clock})=>{ if(ref.current) ref.current.uniforms.uTime.value=clock.elapsedTime; });
  return (
    <mesh position={position}>
      <planeGeometry args={size} />
      <shaderMaterial ref={ref} vertexShader={SCREEN_VERT} fragmentShader={SCREEN_FRAG} uniforms={uniforms} />
    </mesh>
  );
}

function Seat({ position, flip=false }: { position:[number,number,number]; flip?:boolean }) {
  return (
    <group position={position} scale={[flip?-1:1,1,1]}>
      <mesh position={[0,0.3,-0.18]} rotation={[0.15,0,0]} castShadow>
        <boxGeometry args={[0.44,0.7,0.06]} />
        <meshPhysicalMaterial color="#0a0a15" metalness={0.2} roughness={0.8} />
      </mesh>
      <mesh position={[0,-0.05,0]} rotation={[-0.08,0,0]}>
        <boxGeometry args={[0.44,0.06,0.42]} />
        <meshPhysicalMaterial color="#0c0c1a" metalness={0.2} roughness={0.7} />
      </mesh>
      {[-1,1].map(s=>(
        <mesh key={s} position={[s*0.23,0.1,-0.05]}>
          <boxGeometry args={[0.06,0.5,0.38]} />
          <meshPhysicalMaterial color="#080818" />
        </mesh>
      ))}
      <mesh position={[0,0.22,0.02]}>
        <boxGeometry args={[0.06,0.06,0.02]} />
        <meshPhysicalMaterial color="#C9A84C" metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
  );
}

function SteeringWheel({ position }: { position:[number,number,number] }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({clock})=>{ if(ref.current) ref.current.rotation.z=Math.sin(clock.elapsedTime*0.3)*0.04; });
  return (
    <group ref={ref} position={position} rotation={[0.35,0,0]}>
      <mesh>
        <torusGeometry args={[0.2,0.022,10,36]} />
        <meshPhysicalMaterial color="#1a1a28" metalness={0.3} roughness={0.7} />
      </mesh>
      {[0,Math.PI*0.65,Math.PI*1.35].map((a,i)=>(
        <mesh key={i} rotation={[0,0,a]}>
          <boxGeometry args={[0.34,0.022,0.022]} />
          <meshPhysicalMaterial color="#B8BCC8" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
      <mesh>
        <cylinderGeometry args={[0.055,0.055,0.04,18]} />
        <meshPhysicalMaterial color="#C9A84C" metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
  );
}

interface Props { visible?:boolean; progress?:number }

export default function InteriorView({ visible=true, progress=0 }: Props) {
  const ref = useRef<THREE.Group>(null!);
  useFrame(()=>{ if(ref.current) ref.current.visible=visible; });
  return (
    <group ref={ref}>
      <mesh position={[0,-0.15,0]} receiveShadow>
        <boxGeometry args={[2.6,0.04,1.75]} />
        <meshPhysicalMaterial color="#060610" metalness={0.4} roughness={0.6} />
      </mesh>
      <mesh position={[0,1.05,0]}>
        <boxGeometry args={[2.6,0.035,1.75]} />
        <meshPhysicalMaterial color="#080812" metalness={0.2} roughness={0.9} />
      </mesh>
      <mesh position={[1.1,0.35,0]} rotation={[0,0,-0.18]}>
        <boxGeometry args={[0.06,0.65,1.75]} />
        <meshPhysicalMaterial color="#0a0a1a" metalness={0.5} roughness={0.5} />
      </mesh>
      <Screen position={[1.05,0.42,0]}    size={[1.6,0.38]}  accent={new THREE.Color("#00D4FF")} />
      <Screen position={[0.9,0.38,0.48]}  size={[0.45,0.28]} accent={new THREE.Color("#C9A84C")} />
      <Screen position={[0.9,0.38,-0.48]} size={[0.45,0.28]} accent={new THREE.Color("#C9A84C")} />
      <Seat position={[0,0.12, 0.42]} />
      <Seat position={[0,0.12,-0.42]} flip />
      <SteeringWheel position={[0.85,0.38,0.42]} />
      {[[0,0.98,0.86],[0,0.98,-0.86]].map(([x,y,z],i)=>(
        <mesh key={i} position={[x,y,z]}>
          <boxGeometry args={[2.4,0.02,0.02]} />
          <meshBasicMaterial color="#0040ff" />
        </mesh>
      ))}
      {[[0,-0.12,0.86],[0,-0.12,-0.86]].map(([x,y,z],i)=>(
        <mesh key={i} position={[x,y,z]}>
          <boxGeometry args={[2.4,0.02,0.02]} />
          <meshBasicMaterial color="#C9A84C" />
        </mesh>
      ))}
      <mesh position={[0.1,0.08,0]}>
        <boxGeometry args={[1.2,0.22,0.22]} />
        <meshPhysicalMaterial color="#0a0a18" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}
