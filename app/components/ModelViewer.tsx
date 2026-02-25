'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, PerspectiveCamera } from '@react-three/drei';
import { Suspense } from 'react';

function Model() {
  const { scene } = useGLTF('/cute_chick/scene.gltf');
  return <primitive object={scene} scale={1.2} position={[0, -0.5, 0]} rotation={[0.2, -1.5, 0]} />;
}

function Loader() {
  return (
    <mesh>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#F57799" wireframe />
    </mesh>
  );
}

export default function ModelViewer() {
  return (
    <div className="relative w-full max-w-[400px] md:max-w-[500px] lg:max-w-[600px] aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white/30">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100/50 via-purple-100/50 to-yellow-100/50 backdrop-blur-sm"></div>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={2} castShadow />
        <directionalLight position={[-5, -5, -5]} intensity={1} />
        <spotLight position={[0, 10, 0]} intensity={1} angle={0.3} penumbra={1} color="#FFE5EC" />
        <Suspense fallback={<Loader />}>
          <Model />
        </Suspense>
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={2}
          minDistance={5}
          maxDistance={12}
        />
      </Canvas>
    </div>
  );
}
