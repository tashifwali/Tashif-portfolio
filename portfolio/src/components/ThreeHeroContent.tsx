"use client";
 
import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points } from "@react-three/drei";
import * as THREE from "three";
 
// Dynamic canvas texture generator for scrolling code streams in matte grey colors
function createCodeRainCanvas(color1: string, color2: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "rgba(0, 0, 0, 0)";
    ctx.fillRect(0, 0, 256, 1024);
 
    ctx.font = "bold 24px monospace";
    ctx.textAlign = "left";
 
    const chars = [
      "01010110", "const x = 1;", "function()", "import { ... }",
      "let y = true;", "if (err) {", "return 0;", "00101010",
      "npm run dev", "git commit", "mongodb://", "const AI = {}",
      "await fetch", "new Promise", "console.log", "{}", "</>", "[]",
      "01100101", "class Node", "void main()", "system.out", "[] => {}",
      "&&", "||", "++", "--", "===", "=>", "01001111", "01010111"
    ];
 
    const lineCount = 35;
    const lineHeight = 1024 / lineCount;
    for (let i = 0; i < lineCount; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      const color = Math.random() > 0.5 ? color1 : color2;
      ctx.fillStyle = color;
      ctx.fillText(text, 15, i * lineHeight + 22);
    }
  }
  return canvas;
}
 
// 1. Particle Universe (Nebula Dust) Component
interface ParticleUniverseProps {
  count?: number;
  color?: string;
  size?: number;
  speed?: number;
}
 
function ParticleUniverse({
  count = 200,
  color = "#d4af37",
  size = 0.05,
  speed = 0.005,
}: ParticleUniverseProps) {
  const pointsRef = useRef<THREE.Points>(null);
 
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, [count]);
 
  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * speed;
    pointsRef.current.rotation.x = state.clock.getElapsedTime() * (speed * 0.5);
 
    const scale = 1 + Math.sin(state.clock.getElapsedTime() * 0.3) * 0.03;
    pointsRef.current.scale.set(scale, scale, scale);
  });
 
  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={0.12}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}
 
// 2. 3D Scrolling Code Rain / Binary Space Matrix
function CodeRainPlanes() {
  const planesCount = 12; // Simplified: reduced count from 30 to 12
  
  const planes = useMemo(() => {
    const arr = [];
    const colors = ["#aa7c11", "#d4af37"]; // Gold color combo
    for (let i = 0; i < planesCount; i++) {
      const canvas = createCodeRainCanvas(colors[0], colors[1]);
      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      
      texture.offset.y = Math.random();
      
      arr.push({
        position: [
          (Math.random() - 0.5) * 16,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10 - 2
        ],
        scale: [
          1.2 + Math.random() * 0.6,
          4.0 + Math.random() * 3.0,
          1
        ],
        speed: 0.05 + Math.random() * 0.12, // Slower speeds
        texture,
        rotationY: (Math.random() - 0.5) * 0.3
      });
    }
    return arr;
  }, []);
 
  useFrame((state, delta) => {
    planes.forEach((p) => {
      p.texture.offset.y -= p.speed * delta;
    });
  });
 
  return (
    <group>
      {planes.map((p, i) => (
        <mesh 
          key={i} 
          position={p.position as [number, number, number]} 
          scale={p.scale as [number, number, number]} 
          rotation={[0, p.rotationY, 0]}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={p.texture}
            transparent
            opacity={0.04} // Fainter, simpler code streams
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}
 
// 3. Interactive Cybernetic Constellation Net (Grayscale)
function CyberConstellation() {
  const groupRef = useRef<THREE.Group>(null);
  const nodeCount = 25; // Simplified: reduced count from 55 to 25
 
  const nodes = useMemo(() => {
    const arr = [];
    for (let i = 0; i < nodeCount; i++) {
      arr.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 8
        ),
        speed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.004, // Slower movement
          (Math.random() - 0.5) * 0.004,
          (Math.random() - 0.5) * 0.004
        ),
      });
    }
    return arr;
  }, []);
 
  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(nodeCount * nodeCount * 6);
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);
 
  const lineRef = useRef<THREE.LineSegments>(null);
 
  useFrame((state) => {
    if (!groupRef.current || !lineRef.current) return;
    const time = state.clock.getElapsedTime();
    const pointer = state.pointer;
 
    groupRef.current.rotation.y = time * 0.01; // Slower rotation
    groupRef.current.rotation.x = time * 0.005;
 
    const cursor3D = new THREE.Vector3(pointer.x * 4, pointer.y * 4, 0);
 
    nodes.forEach((node) => {
      node.position.add(node.speed);
 
      if (Math.abs(node.position.x) > 4.5) node.speed.x *= -1;
      if (Math.abs(node.position.y) > 4.5) node.speed.y *= -1;
      if (Math.abs(node.position.z) > 4.5) node.speed.z *= -1;
 
      const distToCursor = node.position.distanceTo(cursor3D);
      if (distToCursor < 2.2) {
        const pull = (2.2 - distToCursor) * 0.008;
        const pullDirection = new THREE.Vector3().subVectors(cursor3D, node.position).normalize();
        node.position.addScaledVector(pullDirection, pull);
      }
    });
 
    const posAttr = lineRef.current.geometry.attributes.position as THREE.BufferAttribute;
    let lineIdx = 0;
 
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodes[i].position.distanceTo(nodes[j].position);
        if (dist < 2.0) {
          posAttr.setXYZ(lineIdx, nodes[i].position.x, nodes[i].position.y, nodes[i].position.z);
          posAttr.setXYZ(lineIdx + 1, nodes[j].position.x, nodes[j].position.y, nodes[j].position.z);
          lineIdx += 2;
        }
      }
    }
 
    for (let i = lineIdx; i < nodeCount * nodeCount * 2; i++) {
      posAttr.setXYZ(i, 0, 0, 0);
    }
    posAttr.needsUpdate = true;
  });
 
  return (
    <group ref={groupRef}>
      {/* Node Spheres */}
      {nodes.map((node, i) => (
        <mesh key={i} position={node.position}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial 
            color={i % 3 === 0 ? "#aa7c11" : i % 3 === 1 ? "#d4af37" : "#d1d1d6"} 
            transparent 
            opacity={0.08} 
          />
        </mesh>
      ))}
 
      {/* Network Lines */}
      <lineSegments ref={lineRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#d4af37" transparent opacity={0.08} />
      </lineSegments>
    </group>
  );
}
 
// 4. Faceted Floating Cyber Crystal Core
function CyberCrystal() {
  const meshRef = useRef<THREE.Mesh>(null);
  const outerWireRef = useRef<THREE.Mesh>(null);
  const outerWire2Ref = useRef<THREE.Mesh>(null);
 
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.15; // Slower core spin
      meshRef.current.rotation.y = time * 0.2;
      const pulse = 1 + Math.sin(time * 1.5) * 0.03;
      meshRef.current.scale.set(pulse, pulse, pulse);
    }
    if (outerWireRef.current) {
      outerWireRef.current.rotation.x = -time * 0.08;
      outerWireRef.current.rotation.y = -time * 0.12;
    }
    if (outerWire2Ref.current) {
      outerWire2Ref.current.rotation.y = time * 0.1;
      outerWire2Ref.current.rotation.z = -time * 0.15;
    }
  });
 
  return (
    <group position={[0, 0.5, 0]}>
      {/* Flat shaded Crystal Core */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial
          color="#111111" // Dark matte grey core
          roughness={0.8}
          metalness={0.2}
          emissive="#aa7c11"
          emissiveIntensity={0.15} // Dimmer gold core light
          flatShading={true}
        />
      </mesh>
 
      {/* Outer Grey Wireframe */}
      <mesh ref={outerWireRef}>
        <icosahedronGeometry args={[1.3, 0]} />
        <meshBasicMaterial
          color="#d4af37"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>
 
      {/* Outer Dark Grey Wireframe */}
      <mesh ref={outerWire2Ref}>
        <icosahedronGeometry args={[1.7, 0]} />
        <meshBasicMaterial
          color="#48484a"
          wireframe
          transparent
          opacity={0.04}
        />
      </mesh>
    </group>
  );
}
 
// 5. Interactive Cursor Light
function MouseLight() {
  const lightRef = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    if (!lightRef.current) return;
    lightRef.current.position.x = state.pointer.x * 6;
    lightRef.current.position.y = state.pointer.y * 6;
    lightRef.current.position.z = 2.5;
  });
  return <pointLight ref={lightRef} intensity={0.6} distance={10} color="#d4af37" />;
}
 
// 6. Camera Controller
function SceneController() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const targetCam = useRef({ x: 0, y: 0, z: 7.5 });
 
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) - 0.5;
      mouse.current.y = (e.clientY / window.innerHeight) - 0.5;
    };
 
    const handleScroll = () => {
      const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight || 1);
      targetCam.current.z = 7.5 + scrollPercent * 4;
      targetCam.current.y = -scrollPercent * 3;
    };
 
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
 
  useFrame(() => {
    const targetX = mouse.current.x * 1.5; // Slower camera reactivity
    const targetY = -mouse.current.y * 1.5 + targetCam.current.y;
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.position.z += (targetCam.current.z - camera.position.z) * 0.05;
    camera.lookAt(0, 0, 0);
  });
 
  return null;
}
 
export default function ThreeHeroContent() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.25} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#c5a059" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#aa7c11" />
      <MouseLight />
 
      {/* Render coding particle universes */}
      <ParticleUniverse count={200} color="#d4af37" size={0.05} speed={0.006} />
      <ParticleUniverse count={200} color="#aa7c11" size={0.04} speed={-0.005} />
      
      {/* 3D scrolling binary code rain matrix */}
      <CodeRainPlanes />
      
      {/* Rest of interactive elements */}
      <CyberConstellation />
      <CyberCrystal />
 
      <SceneController />
    </Canvas>
  );
}
