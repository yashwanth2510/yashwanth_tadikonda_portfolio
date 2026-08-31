import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

interface ThreeAvatarProps {
  isTyping: boolean;
  avatarState: "idle" | "scan" | "think";
}

// Check for WebGL support to guard rendering
function isWebGLAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch (e) {
    return false;
  }
}

// Futuristic cybernetic core
function AvatarCore({ isTyping, avatarState }: { isTyping: boolean; avatarState: "idle" | "scan" | "think" }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const ringXRef = useRef<THREE.Mesh>(null);
  const ringYRef = useRef<THREE.Mesh>(null);
  const ringZRef = useRef<THREE.Mesh>(null);
  const visorRef = useRef<THREE.Mesh>(null);
  const headGroupRef = useRef<THREE.Group>(null);

  // Frame animation
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const pointer = state.pointer;

    // Fast speed indicator for thinking / typing
    const speedMult = isTyping || avatarState === "think" ? 3.5 : avatarState === "scan" ? 2.0 : 1.0;

    // Subtle floating height fluctuation
    if (headGroupRef.current) {
      headGroupRef.current.position.y = Math.sin(time * 1.5) * 0.12;

      // Pointer tracking: subtle look-at rotation towards mouse cursor
      const targetRotationX = -pointer.y * 0.35;
      const targetRotationY = pointer.x * 0.35;

      headGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.x,
        targetRotationX,
        0.08
      );
      headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.y,
        targetRotationY,
        0.08
      );
    }

    // Spin core mesh
    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.4 * speedMult;
      coreRef.current.rotation.z = time * 0.35 * speedMult;
      
      // Pulse scale
      const pulse = 1 + Math.sin(time * 4 * speedMult) * 0.06;
      coreRef.current.scale.set(pulse, pulse, pulse);
    }

    // Outer crystalline shielding
    if (shellRef.current) {
      shellRef.current.rotation.y = -time * 0.15;
      shellRef.current.rotation.x = time * 0.1;
    }

    // Outer matrix rings rotating in different plane configurations
    if (ringXRef.current) {
      ringXRef.current.rotation.x = time * 0.8 * speedMult;
      ringXRef.current.rotation.y = time * 0.3;
    }
    if (ringYRef.current) {
      ringYRef.current.rotation.y = -time * 0.6 * speedMult;
      ringYRef.current.rotation.z = time * 0.2;
    }
    if (ringZRef.current) {
      ringZRef.current.rotation.z = time * 1.1 * speedMult;
      ringZRef.current.rotation.x = -time * 0.4;
    }

    // Visor scan sweep
    if (visorRef.current) {
      visorRef.current.position.y = Math.sin(time * 3 * speedMult) * 0.4;
    }
  });

  // Decide colors based on mode
  const coreColor = isTyping || avatarState === "think" ? "#EC4899" : avatarState === "scan" ? "#10B981" : "#3B82F6";
  const ringColor = isTyping || avatarState === "think" ? "#F43F5E" : avatarState === "scan" ? "#34D399" : "#60A5FA";

  return (
    <group>
      {/* Dynamic Floor Grid with tech grid mapping */}
      <gridHelper args={[12, 12, "#3B82F6", "#1E293B"]} position={[0, -2.5, 0]} />

      {/* Primary Cybernetic Head Group */}
      <group ref={headGroupRef} position={[0, 0, 0]}>
        {/* Core Consciousness Core: Glowing icosahedron */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial
            color={coreColor}
            emissive={coreColor}
            emissiveIntensity={1.5}
            wireframe
          />
        </mesh>

        {/* Crystalline Semi-transparent Shield Faceplate */}
        <mesh ref={shellRef}>
          <octahedronGeometry args={[0.9, 2]} />
          <meshPhysicalMaterial
            color="#0F172A"
            emissive="#1E293B"
            transparent
            opacity={0.35}
            roughness={0.1}
            metalness={0.9}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
            wireframe={false}
          />
        </mesh>

        {/* Mechanical Neck / Stand structure */}
        <mesh position={[0, -1.25, 0]}>
          <cylinderGeometry args={[0.15, 0.25, 0.6, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, -1.55, 0]}>
          <cylinderGeometry args={[0.4, 0.55, 0.15, 16]} />
          <meshStandardMaterial color="#1E293B" metalness={0.95} roughness={0.15} />
        </mesh>

        {/* Glowing Visor Scanner Line */}
        <mesh ref={visorRef} position={[0, 0, 0.85]}>
          <boxGeometry args={[0.92, 0.04, 0.2]} />
          <meshStandardMaterial
            color={coreColor}
            emissive={coreColor}
            emissiveIntensity={3.0}
            transparent
            opacity={0.9}
          />
        </mesh>
      </group>

      {/* Cybernetic Matrix Data Rings */}
      <mesh ref={ringXRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.5, 0.02, 12, 48]} />
        <meshStandardMaterial color={ringColor} emissive={ringColor} emissiveIntensity={1.2} />
      </mesh>
      <mesh ref={ringYRef} rotation={[0, Math.PI / 4, 0]}>
        <torusGeometry args={[1.65, 0.015, 8, 48]} />
        <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={1.0} />
      </mesh>
      <mesh ref={ringZRef} rotation={[0, 0, Math.PI / 3]}>
        <torusGeometry args={[1.8, 0.012, 8, 36]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.8} />
      </mesh>

      {/* Floating satellites/bits */}
      <group>
        <mesh position={[2, 1, -1.5]}>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial color="#60A5FA" emissive="#3B82F6" wireframe />
        </mesh>
        <mesh position={[-2, -0.5, 1]}>
          <icosahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial color="#ACF5F5" emissive="#10B981" wireframe />
        </mesh>
      </group>
    </group>
  );
}

export default function ThreeAvatar({ isTyping, avatarState }: ThreeAvatarProps) {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

  if (!webglSupported) {
    // 2D SVG Cybernetic fallback if WebGL fails
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center p-4 border border-zinc-800 rounded-none shadow-inner select-none">
        <div className="relative w-40 h-40 flex items-center justify-center border border-dashed border-zinc-700 rounded-full animate-spin-slow mb-4">
          <div className="absolute w-32 h-32 rounded-full border-2 border-dashed border-blue-500/30 animate-reverse-spin" />
          <div className="absolute w-24 h-24 rounded-full border-4 border-double border-cyan-500/40" />
          <div className="w-16 h-16 bg-blue-600/10 border border-blue-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.3)]">
            <span className="text-2xl font-black text-blue-400 font-mono">2D</span>
          </div>
        </div>
        <p className="font-mono text-xs text-blue-400 uppercase tracking-widest font-black">
          WebGL Simulation Offline
        </p>
        <span className="text-[10px] text-zinc-500 mt-1 max-w-[180px]">
          Procedural vector hologram standby loop active.
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-zinc-950 dark:bg-black rounded-none border border-zinc-90 w-full overflow-hidden flex items-center justify-center">
      {/* 3D Render Canvas */}
      <Canvas style={{ width: "100%", height: "100%" }}>
        <PerspectiveCamera makeDefault position={[0, 0, 4.2]} fov={55} />
        
        {/* Futuristic Space Environment Background Particles */}
        <Stars radius={100} depth={50} count={900} factor={4} saturation={0.8} fade speed={1.5} />
        
        {/* Immersive futuristic stage lights */}
        <ambientLight intensity={0.25} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#3B82F6" />
        <pointLight position={[-5, -5, -5]} intensity={1.0} color="#EF4444" />
        <directionalLight position={[0, 5, 0]} intensity={1.2} color="#10B981" />
        <spotLight position={[0, 4, 3]} angle={0.4} penumbra={1} intensity={2.0} color="#ffffff" castShadow />

        {/* Primary procedural core model */}
        <AvatarCore isTyping={isTyping} avatarState={avatarState} />

        {/* Camera interaction controls (Orbit) */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          maxDistance={6.0}
          minDistance={2.5}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 3}
          autoRotate={avatarState === "idle" && !isTyping}
          autoRotateSpeed={1.2}
        />
      </Canvas>

      {/* Glowing Neon overlay effect corners */}
      <div className="absolute inset-0 border border-zinc-900 pointer-events-none" />
      <div className="absolute top-2 right-2 flex items-center gap-1.5 px-2 py-0.5 bg-black/80 border border-zinc-800 rounded-none text-[8px] font-mono text-cyan-400 uppercase font-black uppercase tracking-wider backdrop-blur-sm shadow-[1px_1px_0px_#2563EB]/40 select-none pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping absolute" />
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 relative" />
        R3F Core rendering
      </div>
    </div>
  );
}
