import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshWobbleMaterial, Sphere, Cylinder, Box } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField() {
  const particlesRef = useRef()
  const count = 1200 // More particles for the "tingling" effect

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30
    }
    return pos
  }, [])

  const sizes = useMemo(() => {
    const s = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      s[i] = Math.random() * 2 + 0.5
    }
    return s
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      // Jittery, fast motion for tingling effect
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05
      particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05
      // Small scale jitter
      particlesRef.current.scale.x = 1 + Math.sin(state.clock.elapsedTime * 10) * 0.05
      particlesRef.current.scale.y = 1 + Math.cos(state.clock.elapsedTime * 10) * 0.05
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#ff8c00" // Orange particles
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

// A soft, wobbly cartoon character
function SoftCharacter({ position, color, scale = 1, speed = 2, factor = 0.5 }) {
  const group = useRef()
  
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.5
      group.current.position.y += Math.sin(state.clock.elapsedTime * speed) * 0.005
    }
  })

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <group ref={group} position={position} scale={scale}>
        {/* Soft Body */}
        <Sphere args={[0.8, 64, 64]}>
          <MeshWobbleMaterial
            color={color}
            roughness={0.2}
            metalness={0.1}
            factor={factor}
            speed={speed}
          />
        </Sphere>
        {/* Eyes */}
        <group position={[0, 0.1, 0.75]}>
          <Sphere args={[0.12, 16, 16]} position={[-0.3, 0, 0]}>
            <meshStandardMaterial color="#2d2d2d" roughness={0.5} />
          </Sphere>
          <Sphere args={[0.04, 16, 16]} position={[-0.3, 0.05, 0.1]}>
            <meshBasicMaterial color="#ffffff" />
          </Sphere>
          
          <Sphere args={[0.12, 16, 16]} position={[0.3, 0, 0]}>
            <meshStandardMaterial color="#2d2d2d" roughness={0.5} />
          </Sphere>
          <Sphere args={[0.04, 16, 16]} position={[0.3, 0.05, 0.1]}>
            <meshBasicMaterial color="#ffffff" />
          </Sphere>
        </group>
        {/* Little floating hands/paws */}
        <Sphere args={[0.2, 32, 32]} position={[-0.9, -0.2, 0.2]}>
           <MeshWobbleMaterial color={color} roughness={0.2} factor={1} speed={speed} />
        </Sphere>
        <Sphere args={[0.2, 32, 32]} position={[0.9, -0.2, 0.2]}>
           <MeshWobbleMaterial color={color} roughness={0.2} factor={1} speed={speed} />
        </Sphere>
      </group>
    </Float>
  )
}

function FloatingShapes() {
  const group = useRef()

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  const shapes = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10 - 2,
      ],
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      ],
      scale: Math.random() * 0.3 + 0.1,
      color: Math.random() > 0.5 ? '#ff8c00' : '#ffb347', // Orange shades
      speed: Math.random() * 3 + 1,
      type: Math.random() > 0.5 ? 'box' : 'cylinder'
    }))
  }, [])

  return (
    <group ref={group}>
      {shapes.map((shape, i) => (
        <Float key={i} speed={shape.speed} rotationIntensity={3} floatIntensity={2}>
          <group position={shape.position} rotation={shape.rotation} scale={shape.scale}>
            {shape.type === 'box' ? (
               <Box args={[1, 1, 1]}>
                 <meshStandardMaterial color={shape.color} roughness={0.3} metalness={0.1} />
               </Box>
            ) : (
               <Cylinder args={[0.5, 0.5, 1, 16]}>
                 <meshStandardMaterial color={shape.color} roughness={0.3} metalness={0.1} />
               </Cylinder>
            )}
          </group>
        </Float>
      ))}
    </group>
  )
}

function InteractiveMascots() {
  const group = useRef()
  
  useFrame((state) => {
    if (group.current) {
      const scrollY = window.scrollY
      
      const targetX = Math.sin(scrollY * 0.002) * 4
      const targetY = Math.cos(scrollY * 0.003) * 2
      const targetZ = Math.sin(scrollY * 0.001) * 2 - 1
      
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, targetX, 0.05)
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, targetY, 0.05)
      group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, targetZ, 0.05)
      
      group.current.rotation.y += 0.005
    }
  })

  return (
    <group ref={group}>
      <SoftCharacter position={[-1.5, 0, 0]} color="#ffb347" scale={0.8} speed={3} factor={0.6} />
      <SoftCharacter position={[1.5, 0.5, 0]} color="#ff8c00" scale={0.6} speed={4} factor={0.8} />
    </group>
  )
}

export default function HeroScene() {
  return (
    <div className="three-canvas-container">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-5, -3, -5]} intensity={1.2} color="#ffb347" />
        <pointLight position={[3, 3, 3]} intensity={1} color="#ff8c00" />
        
        <ParticleField />
        <FloatingShapes />
        <InteractiveMascots />
        
        {/* Additional background mascot */}
        <SoftCharacter position={[3.5, -2, -3]} color="#ff5722" scale={1.2} speed={1.5} factor={0.4} />
      </Canvas>
    </div>
  )
}
