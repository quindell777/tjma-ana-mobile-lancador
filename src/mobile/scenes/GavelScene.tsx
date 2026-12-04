import { Float, Outlines } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { SceneProps } from '../Presence3D'
import { SceneCanvas, themeColors } from './common'

/** m5 · Brutal — martelo de juiz em toon com contorno preto; ao pensar, bate no bloco. */
function Gavel({ state, reduced }: SceneProps) {
  const C = useMemo(themeColors, [])
  const arm = useRef<THREE.Group>(null)
  const block = useRef<THREE.Group>(null)
  const ink = C.ink
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (!arm.current || !block.current) return
    let angle = 0.3 + (reduced ? 0 : Math.sin(t * 1.2) * 0.06)
    if (!reduced && state !== 'idle') {
      const f = state === 'thinking' ? 2.6 : 1.4
      const p = (t * f) % 1
      angle = p < 0.25 ? 0.9 * (1 - p / 0.25) : 0.9 * ((p - 0.25) / 0.75)
      const hit = p > 0.2 && p < 0.32
      block.current.scale.y = hit ? 0.82 : block.current.scale.y + (1 - block.current.scale.y) * 0.2
    }
    arm.current.rotation.z += (angle - arm.current.rotation.z) * 0.35
  })
  return (
    <Float speed={reduced ? 0 : 1} floatIntensity={0.25} rotationIntensity={0}>
      <group rotation={[0.25, -0.6, 0]} position={[0, -0.3, 0]}>
        {/* Bloco */}
        <group ref={block} position={[0.55, -0.55, 0]}>
          <mesh>
            <cylinderGeometry args={[0.75, 0.8, 0.32, 48]} />
            <meshToonMaterial color="#ffffff" />
            <Outlines thickness={0.035} color={ink} />
          </mesh>
        </group>
        {/* Martelo, girando no cabo */}
        <group ref={arm} position={[-1.3, 0.12, 0]}>
          <mesh position={[0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.07, 0.09, 1.9, 24]} />
            <meshToonMaterial color={ink} />
          </mesh>
          <group position={[1.85, 0.05, 0]}>
            <mesh>
              <cylinderGeometry args={[0.32, 0.32, 1.05, 40]} />
              <meshToonMaterial color={C.b600} />
              <Outlines thickness={0.035} color={ink} />
            </mesh>
            {[-0.38, 0.38].map((y) => (
              <mesh key={y} position={[0, y, 0]}>
                <cylinderGeometry args={[0.345, 0.345, 0.09, 40]} />
                <meshToonMaterial color={ink} />
              </mesh>
            ))}
          </group>
        </group>
      </group>
    </Float>
  )
}

export default function GavelScene(props: SceneProps) {
  return (
    <SceneCanvas camera={{ position: [0, 0.6, 5.4], fov: 40 }}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 5, 4]} intensity={1.8} />
      <Gavel {...props} />
    </SceneCanvas>
  )
}
