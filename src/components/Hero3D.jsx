import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls } from '@react-three/drei';

const ModernShape = () => {
    const meshRef = useRef();
    const [hovered, setHover] = useState(false);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.1;
            meshRef.current.rotation.y += delta * 0.2;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <mesh
                ref={meshRef}
                scale={2.2} // Reduced scale to fit better
                onPointerOver={() => setHover(true)}
                onPointerOut={() => setHover(false)}
            >
                <icosahedronGeometry args={[1, 32]} />
                {/* Minimalist Glass / Frosted Ice Material */}
                <MeshDistortMaterial
                    color="#e0e7ff"
                    envMapIntensity={1}
                    clearcoat={1}
                    clearcoatRoughness={0}
                    metalness={0.2}
                    roughness={0}
                    distort={0.4}
                    speed={2}
                    transparent={true}
                    opacity={0.8}
                />
            </mesh>
        </Float>
    );
};

const Hero3D = () => {
    return (
        <div className="w-full h-full min-h-[400px] flex items-center justify-center relative cursor-grab active:cursor-grabbing">
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }} className="w-full h-full">
                <Suspense fallback={null}>
                    {/* Lighting adapted for high contrast black object */}
                    <ambientLight intensity={2} />
                    <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
                    <directionalLight position={[-10, -10, -5]} intensity={2} color="#ffffff" />
                    <pointLight position={[0, 0, 5]} intensity={0.5} color="#ffffff" />
                    <ModernShape />
                    <OrbitControls enableZoom={false} enablePan={false} />
                </Suspense>
            </Canvas>
        </div>
    );
};

export default Hero3D;
