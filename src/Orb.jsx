import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, MeshTransmissionMaterial } from '@react-three/drei'

function BlueOrb() {
  const mesh = useRef()
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.18
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12
    }
  })
  return (
    <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.45}>
      <mesh ref={mesh} scale={1.35}>
        <icosahedronGeometry args={[1, 5]} />
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={0.35}
          roughness={0.16}
          chromaticAberration={0.08}
          anisotropy={0.25}
          color="#72bfff"
          metalness={0.72}
          transmission={0.35}
        />
      </mesh>
    </Float>
  )
}

export default function Orb() {
  return (
    <div className="orb-canvas" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 4.6], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 4, 4]} intensity={2.2} color="#d7efff" />
        <pointLight position={[-3, -2, 2]} intensity={2} color="#2869ad" />
        <BlueOrb />
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}