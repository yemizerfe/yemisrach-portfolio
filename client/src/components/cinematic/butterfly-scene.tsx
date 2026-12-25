"use client";

import { useEffect, useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

function Butterfly() {
  const group = useRef<THREE.Group>(null);
  const leftWing = useRef<THREE.Mesh>(null);
  const rightWing = useRef<THREE.Mesh>(null);

  const trail = useMemo(() => {
    const count = 40;
    const positions = new Float32Array(count * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: "#f5c542",
      size: 0.08,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    return new THREE.Points(geo, mat);
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      const x = Math.sin(t * 0.6) * 2.2;
      const y = Math.sin(t * 0.9) * 1.0 + 0.4;
      const z = Math.cos(t * 0.5) * 1.2;
      group.current.position.set(x, y, z);
      group.current.rotation.y = Math.atan2(
        Math.cos(t * 0.6) * 2.2,
        -Math.sin(t * 0.5) * 1.2,
      );
    }
    const flap = Math.sin(t * 6) * 0.6;
    if (leftWing.current) leftWing.current.rotation.y = flap;
    if (rightWing.current) rightWing.current.rotation.y = -flap;

    const arr = trail.geometry.attributes.position.array as Float32Array;
    for (let i = arr.length - 3; i >= 3; i -= 3) {
      arr[i] = arr[i - 3];
      arr[i + 1] = arr[i - 2];
      arr[i + 2] = arr[i - 1];
    }
    if (group.current) {
      arr[0] = group.current.position.x;
      arr[1] = group.current.position.y;
      arr[2] = group.current.position.z;
    }
    trail.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group>
      <primitive object={trail} />
      <group ref={group}>
        <mesh ref={leftWing} position={[-0.18, 0, 0]}>
          <planeGeometry args={[0.5, 0.35]} />
          <meshStandardMaterial
            color="#f0b429"
            emissive="#f5c542"
            emissiveIntensity={0.6}
            side={THREE.DoubleSide}
            transparent
            opacity={0.95}
          />
        </mesh>
        <mesh ref={rightWing} position={[0.18, 0, 0]}>
          <planeGeometry args={[0.5, 0.35]} />
          <meshStandardMaterial
            color="#f0b429"
            emissive="#f5c542"
            emissiveIntensity={0.6}
            side={THREE.DoubleSide}
            transparent
            opacity={0.95}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial
            color="#f5f0e6"
            emissive="#f5c542"
            emissiveIntensity={1.2}
          />
        </mesh>
      </group>
    </group>
  );
}

function City() {
  const meshes = useMemo(() => {
    const arr: { x: number; h: number; z: number }[] = [];
    for (let i = 0; i < 28; i++) {
      arr.push({
        x: (i - 14) * 0.9 + (Math.random() - 0.5) * 0.4,
        h: 0.6 + Math.random() * 2.4,
        z: -4 - Math.random() * 6,
      });
    }
    return arr;
  }, []);

  return (
    <group>
      {meshes.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2 - 2, b.z]}>
          <boxGeometry args={[0.5, b.h, 0.5]} />
          <meshStandardMaterial
            color="#0a1020"
            emissive="#c9922a"
            emissiveIntensity={0.15}
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 200;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return arr;
  }, []);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#f0b429"
        size={0.03}
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export function ButterflyScene() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_50%_30%,#1a1408,transparent_60%),#03050a]"
      />
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 1, 6], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#03050a"]} />
        <fog attach="fog" args={["#03050a", 6, 18]} />
        <ambientLight intensity={0.3} />
        <pointLight position={[3, 2, 4]} intensity={1.2} color="#f0b429" />
        <pointLight position={[-3, 1, 2]} intensity={0.6} color="#c9922a" />
        <Stars
          radius={60}
          depth={40}
          count={1200}
          factor={2}
          saturation={0}
          fade
          speed={0.3}
        />
        <Particles />
        <City />
        <Butterfly />
      </Canvas>
    </div>
  );
}