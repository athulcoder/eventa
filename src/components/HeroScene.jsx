import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, MeshWobbleMaterial, Sphere, Torus, Cylinder } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField() {
  const particlesRef = useRef()
  const count = 800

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
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.015
      particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05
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
        size={0.04}
        color="#f3e5ab"
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function GoldRings() {
  const ring1Ref = useRef()
  const ring2Ref = useRef()
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
    }
    if (ring1Ref.current && ring2Ref.current) {
      ring1Ref.current.rotation.x = state.clock.elapsedTime * 0.2
      ring2Ref.current.rotation.z = state.clock.elapsedTime * 0.15
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef} position={[2.5, 0.5, -2]}>
        <Torus ref={ring1Ref} args={[1.2, 0.15, 32, 64]} rotation={[Math.PI / 4, 0, 0]}>
          <MeshDistortMaterial
            color="#d4af37"
            roughness={0.1}
            metalness={1}
            distort={0.1}
            speed={1}
            envMapIntensity={1}
          />
        </Torus>
        <Torus ref={ring2Ref} args={[1.2, 0.15, 32, 64]} position={[0.5, 0, 0]} rotation={[0, Math.PI / 4, 0]}>
          <MeshDistortMaterial
            color="#f3e5ab"
            roughness={0.1}
            metalness={0.9}
            distort={0.1}
            speed={1}
            envMapIntensity={1}
          />
        </Torus>
      </group>
    </Float>
  )
}

function DiyaLantern() {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.2 - 1
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5}>
      <group ref={meshRef} position={[-3.5, -1, -3]}>
        {/* Base of Diya */}
        <Cylinder args={[0.8, 0.4, 0.4, 32]} position={[0, -0.2, 0]}>
          <meshStandardMaterial color="#b87333" roughness={0.3} metalness={0.8} />
        </Cylinder>
        {/* Flame */}
        <Sphere args={[0.3, 16, 16]} position={[0, 0.3, 0]}>
          <MeshWobbleMaterial
            color="#ff5722"
            emissive="#ff9800"
            emissiveIntensity={2}
            roughness={0.1}
            factor={1}
            speed={4}
          />
        </Sphere>
      </group>
    </Float>
  )
}

function FloatingPetals() {
  const group = useRef()

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  const petals = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8 - 2,
      ],
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      ],
      scale: Math.random() * 0.15 + 0.05,
      color: Math.random() > 0.5 ? '#8b0000' : '#d4af37', // Red or Gold
      speed: Math.random() * 2 + 1,
    }))
  }, [])

  return (
    <group ref={group}>
      {petals.map((petal, i) => (
        <Float key={i} speed={petal.speed} rotationIntensity={2} floatIntensity={1}>
          <group position={petal.position} rotation={petal.rotation}>
            <Cylinder args={[petal.scale, petal.scale * 0.1, 0.02, 16]} rotation={[Math.PI / 2, 0, 0]}>
              <meshStandardMaterial
                color={petal.color}
                roughness={0.4}
                metalness={0.2}
                side={THREE.DoubleSide}
              />
            </Cylinder>
          </group>
        </Float>
      ))}
    </group>
  )
}

function CoupleOrbs() {
  const group = useRef()
  
  useFrame((state) => {
    if (group.current) {
      // Calculate a target position based on scroll to make them "navigate" the site
      const scrollY = window.scrollY
      
      // Dynamic movement based on scroll
      const targetX = Math.sin(scrollY * 0.002) * 5
      const targetY = Math.cos(scrollY * 0.003) * 3
      const targetZ = Math.sin(scrollY * 0.001) * 2 - 1
      
      // Smooth interpolation using lerp
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, targetX, 0.05)
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, targetY, 0.05)
      group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, targetZ, 0.05)
      
      // Slowly revolve around each other
      group.current.rotation.y += 0.01
      group.current.rotation.z += 0.005
    }
  })

  return (
    <group ref={group}>
      <Float speed={2} floatIntensity={2}>
        <Sphere args={[0.5, 32, 32]} position={[-0.8, 0, 0]}>
          <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.5} roughness={0.1} metalness={0.8} />
        </Sphere>
      </Float>
      <Float speed={2.5} floatIntensity={2} rotationIntensity={1}>
        <Sphere args={[0.4, 32, 32]} position={[0.8, 0.2, 0]}>
          <meshStandardMaterial color="#8b0000" emissive="#8b0000" emissiveIntensity={0.5} roughness={0.2} metalness={0.5} />
        </Sphere>
      </Float>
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
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#fcf8ee" />
        <pointLight position={[-5, -3, -5]} intensity={1} color="#ff9800" />
        <pointLight position={[3, 3, 3]} intensity={0.8} color="#d4af37" />
        <ParticleField />
        <GoldRings />
        <DiyaLantern />
        <FloatingPetals />
        <CoupleOrbs />
      </Canvas>
    </div>
  )
}
