import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { Container, Fullscreen, Text } from '@react-three/uikit'
import React, { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'

/* The canvas is decorative: it never captures pointer events, so it can sit
   behind the real DOM page without stealing clicks or scroll. */

const pointer = { x: 0, y: 0 }

function useIsNarrow() {
  const [narrow, setNarrow] = React.useState(false)
  React.useEffect(() => {
    const query = window.matchMedia('(max-width: 860px)')
    const update = () => setNarrow(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return narrow
}

function useParallax() {
  React.useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}

function NodeCloud() {
  const group = useRef<THREE.Group>(null)

  const nodes = useMemo(() => {
    const items: Array<{ position: [number, number, number]; scale: number; bright: boolean }> = []
    const count = 64
    const radius = 3.35
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = i * 2.399963
      items.push({
        position: [Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius],
        scale: 0.035 + ((i * 37) % 11) / 900,
        bright: i % 9 === 0,
      })
    }
    return items
  }, [])

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.055
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, pointer.y * 0.16, 0.04)
    const t = state.clock.elapsedTime
    group.current.position.y = Math.sin(t * 0.35) * 0.12
  })

  return (
    <group ref={group} rotation={[0.2, 0, 0.1]}>
      {nodes.map((node, index) => (
        <mesh key={index} position={node.position} scale={node.bright ? node.scale * 2.2 : node.scale}>
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color={node.bright ? '#22d3ee' : '#3b6ea5'}
            transparent
            opacity={node.bright ? 0.95 : 0.6}
          />
        </mesh>
      ))}
    </group>
  )
}

function Core() {
  const outer = useRef<THREE.Mesh>(null)
  const inner = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (outer.current) {
      outer.current.rotation.y -= delta * 0.09
      outer.current.rotation.z += delta * 0.035
    }
    if (inner.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 0.9) * 0.035
      inner.current.scale.setScalar(pulse)
    }
  })

  return (
    <group>
      <mesh ref={outer}>
        <icosahedronGeometry args={[2.55, 1]} />
        <meshBasicMaterial color="#2f8fd0" wireframe transparent opacity={0.28} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.55, 2]} />
        <meshBasicMaterial color="#0b2a44" transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)
  useFrame(() => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.22, 0.03)
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, pointer.x * 0.35, 0.03)
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, -pointer.y * 0.25, 0.03)
  })
  return <group ref={group}>{children}</group>
}

/* Rendered inside WebGL with @react-three/uikit — a Three.js UI kit.
   Deliberately Latin-only: the SDF text renderer has no CJK glyphs, so all
   Chinese copy lives in the DOM layer instead. */
function Hud() {
  return (
    <Fullscreen>
      <Container
        positionTop={28}
        positionRight={28}
        positionType="absolute"
        flexDirection="column"
        gap={4}
        padding={18}
        borderRadius={18}
        backgroundColor="rgba(6,10,18,0.55)"
        borderWidth={1}
        borderColor="rgba(94,234,212,0.28)"
      >
        <Text fontSize={11} color="#5eead4" letterSpacing={2}>
          SYSTEM ONE
        </Text>
        <Text fontSize={20} color="#e9f6ff">
          JEV / DECISION MODEL
        </Text>
        <Container flexDirection="row" gap={6} marginTop={6}>
          <Text fontSize={11} color="#8ba3b8">
            CHOICE
          </Text>
          <Text fontSize={11} color="#3d5a70">
            /
          </Text>
          <Text fontSize={11} color="#8ba3b8">
            SCORE
          </Text>
          <Text fontSize={11} color="#3d5a70">
            /
          </Text>
          <Text fontSize={11} color="#8ba3b8">
            NOUL
          </Text>
        </Container>
        <Container flexDirection="row" gap={6}>
          <Text fontSize={11} color="#8ba3b8">
            TYPED ANSWERS
          </Text>
          <Text fontSize={11} color="#5eead4">
            / NO PROSE
          </Text>
        </Container>
      </Container>
    </Fullscreen>
  )
}

class CanvasBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) return null
    return this.props.children
  }
}

export default function Scene() {
  useParallax()
  const narrow = useIsNarrow()

  return (
    <div className="bg" aria-hidden="true">
      <CanvasBoundary>
        <Canvas
          dpr={narrow ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0, 9], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#05060a']} />
          <fog attach="fog" args={['#05060a', 9, 22]} />
          <Suspense fallback={null}>
            <Stars radius={70} depth={45} count={narrow ? 1100 : 2600} factor={3.4} saturation={0} fade speed={0.55} />
            <Rig>
              <Core />
              {!narrow && <NodeCloud />}
            </Rig>
            {!narrow && <Hud />}
          </Suspense>
        </Canvas>
      </CanvasBoundary>
    </div>
  )
}
