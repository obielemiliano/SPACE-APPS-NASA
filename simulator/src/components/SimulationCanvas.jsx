import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Sphere, Trail, Float, useTexture } from '@react-three/drei';
import { Suspense, useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

function Earth({ currentStep, dataLayer }) {
  const earthRef = useRef();

  const [colorMap, normalMap, specularMap] = useTexture([
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg'
  ]);

  useFrame((state) => {
    if (earthRef.current && currentStep === 0) {
      earthRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group ref={earthRef}>
      <Sphere args={[1, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial
          map={colorMap}
          normalMap={normalMap}
          roughnessMap={specularMap}
          roughness={0.7}
          metalness={0.1}
        />
      </Sphere>
      {/* Atmosphere Glow */}
      <Sphere args={[1.05, 32, 32]}>
        <meshBasicMaterial
          color="#4ca1ff"
          transparent={true}
          opacity={0.15}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Data Layers */}
      {dataLayer === 'thermal' && (
        <Sphere args={[1.02, 32, 32]}>
          <meshBasicMaterial color="#ff3300" transparent opacity={0.4} />
        </Sphere>
      )}
      {dataLayer === 'dust' && (
        <Sphere args={[1.03, 32, 32]}>
          <meshBasicMaterial color="#9ca3af" transparent opacity={0.6} />
        </Sphere>
      )}
    </group>
  );
}

function Sun() {
  const sunMap = useTexture('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/lava/lavatile.jpg');
  const sunRef = useRef();

  useFrame((state) => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.002;
    }
  });

  return (
    <mesh position={[15, 2, 10]} ref={sunRef}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial
        map={sunMap}
        emissiveMap={sunMap}
        emissive="#ffcc00"
        emissiveIntensity={1.5}
        roughness={1}
      />
      {/* Physically based point light needs high intensity due to distance drop-off */}
      <pointLight intensity={1000} color="#fffcf2" distance={500} decay={2} />
      {/* Sun glow */}
      <mesh>
        <sphereGeometry args={[2.8, 32, 32]} />
        <meshBasicMaterial color="#ff9900" transparent opacity={0.3} />
      </mesh>
    </mesh>
  );
}

function Moon({ currentStep }) {
  const moonRef = useRef();
  const moonMap = useTexture('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/moon_1024.jpg');

  useFrame((state) => {
    if (moonRef.current && currentStep === 0) {
      const time = state.clock.getElapsedTime();
      // Orbit around Earth
      moonRef.current.position.x = Math.sin(time * 0.5) * 2;
      moonRef.current.position.z = Math.cos(time * 0.5) * 2;
      moonRef.current.rotation.y += 0.005;
    }
  });

  return (
    <mesh ref={moonRef} position={[2, 0, 0]}>
      <sphereGeometry args={[0.27, 32, 32]} />
      <meshStandardMaterial map={moonMap} roughness={0.9} metalness={0.1} />
    </mesh>
  );
}

function Comet({ currentStep, setStep, diameter, velocity }) {
  const cometRef = useRef();
  const target = new THREE.Vector3(0, 0, 0); // Earth center

  // Base speed on velocity (20 km/s -> 0.05 speed factor)
  const speed = (velocity / 20) * 0.05;

  // Base size on diameter (100m -> 0.08 scale)
  const scale = Math.max(0.04, (diameter / 100) * 0.08);

  useFrame(() => {
    if (currentStep === 2 && cometRef.current) {
      // Simulate trajectory towards Earth
      const currentPos = cometRef.current.position;
      const direction = target.clone().sub(currentPos).normalize();

      if (currentPos.distanceTo(target) > 1.05 + scale) {
        currentPos.add(direction.multiplyScalar(speed));
      } else {
        // Impact!
        if (setStep) setStep(3);
      }
    } else if (currentStep === 0 || currentStep === 1) {
      // Reset position
      if (cometRef.current) {
        cometRef.current.position.set(5, 3, 5);
      }
    }
  });

  if (currentStep < 1) return null; // Don't show in explore mode until identified

  return (
    <group ref={cometRef} position={[5, 3, 5]}>
      <Trail
        width={scale * 20}
        color={'#ffaa00'}
        length={15}
        decay={1}
        local={false}
        stride={0}
        interval={1}
      >
        <Sphere args={[scale, 16, 16]}>
          <meshStandardMaterial color="#ff5500" emissive="#ff2200" emissiveIntensity={2} />
        </Sphere>
      </Trail>
      {/* Heat shield/Glow */}
      {currentStep >= 2 && (
        <Sphere args={[scale * 2, 16, 16]}>
          <meshBasicMaterial color="#ffaa00" transparent opacity={0.6} />
        </Sphere>
      )}
    </group>
  );
}

function ImpactEffect({ currentStep }) {
  const waveRef = useRef();
  const flashRef = useRef();

  useFrame(() => {
    if (currentStep === 3) {
      if (waveRef.current && waveRef.current.scale.x < 15) {
        waveRef.current.scale.addScalar(0.3);
        waveRef.current.material.opacity = Math.max(0, 1 - waveRef.current.scale.x / 15);
      }
      if (flashRef.current) {
        flashRef.current.intensity = Math.max(0, flashRef.current.intensity - 0.2);
      }
    } else {
      if (waveRef.current) {
        waveRef.current.scale.set(1, 1, 1);
        waveRef.current.material.opacity = 0;
      }
      if (flashRef.current) {
        flashRef.current.intensity = 10;
      }
    }
  });

  return (
    <group position={[0, 0, 1]}>
      <mesh ref={waveRef}>
        <ringGeometry args={[0.1, 0.4, 64]} />
        <meshBasicMaterial color="#ff3300" transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>
      {currentStep === 3 && (
        <pointLight ref={flashRef} color="#ff3300" intensity={10} distance={50} />
      )}
    </group>
  );
}

export default function SimulationCanvas({ currentStep, setStep, diameter, velocity, dataLayer }) {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
      <color attach="background" args={['#010104']} />
      <ambientLight intensity={0.05} />

      <Suspense fallback={null}>
        <Stars radius={100} depth={50} count={8000} factor={4} saturation={0} fade speed={1} />
        <Earth currentStep={currentStep} dataLayer={dataLayer} />
        <Moon currentStep={currentStep} />
        <Sun />
        <Comet currentStep={currentStep} setStep={setStep} diameter={diameter} velocity={velocity} />
        <ImpactEffect currentStep={currentStep} />
      </Suspense>

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        autoRotate={currentStep === 0}
        autoRotateSpeed={0.3}
        maxDistance={10}
        minDistance={1.2}
      />
    </Canvas>
  );
}
