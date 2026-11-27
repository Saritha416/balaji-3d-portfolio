import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer, Sparkles } from '@react-three/drei'
import { CameraRig } from '@/components/canvas/CameraRig'
import { CircuitBoard } from '@/components/canvas/CircuitBoard'
import { HoloRing } from '@/components/canvas/HoloRing'
import { MicroChip } from '@/components/canvas/MicroChip'
import { SceneRig } from '@/components/canvas/SceneRig'
import { SignalRing } from '@/components/canvas/SignalRing'
import type { Vec3 } from '@/types'

const CAMERA_POSITION: Vec3 = [0, 4.6, 8.4]

interface HeroSceneProps {
  /** false pauses rendering (hero scrolled out of view). */
  active: boolean
  /** false disables motion (prefers-reduced-motion). */
  animated: boolean
}

export default function HeroScene({ active, animated }: HeroSceneProps) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: CAMERA_POSITION, fov: 38, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <fog attach="fog" args={['#02040a', 11, 22]} />

      {/* Lights */}
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 3]} intensity={0.8} color="#a5c4ff" />
      <pointLight position={[-3, 1.5, 3]} intensity={5} distance={9} color="#8b5cf6" />

      {/* Offline reflections for the metallic chip */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#22d3ee"
          position={[-5, 3, -4]}
          scale={[8, 2, 1]}
          rotation-y={Math.PI / 4}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#8b5cf6"
          position={[5, 2, 3]}
          scale={[6, 2, 1]}
          rotation-y={-Math.PI / 3}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#2f6bff"
          position={[0, 6, 0]}
          scale={4}
          rotation-x={Math.PI / 2}
        />
      </Environment>

      <CameraRig base={CAMERA_POSITION} animated={animated} />

      <SceneRig animated={animated}>
        <CircuitBoard animated={animated} />
        <MicroChip animated={animated} />

        <HoloRing radius={2.35} color="#22d3ee" speed={0.5} animated={animated} />
        <HoloRing
          radius={3.3}
          color="#8b5cf6"
          speed={-0.3}
          animated={animated}
          y={0.15}
          tilt={[Math.PI / 2.15, 0.2, 0]}
          opacity={0.55}
        />

        <SignalRing animated={animated} radius={2.9} color="#22d3ee" />
        <SignalRing
          animated={animated}
          radius={3.6}
          amplitude={0.08}
          frequency={12}
          speed={-1.1}
          color="#2f6bff"
          y={0.05}
        />

        <Sparkles
          count={80}
          scale={[9, 4, 9]}
          size={2.4}
          speed={animated ? 0.35 : 0}
          opacity={0.7}
          color="#67e8f9"
          position={[0, 1, 0]}
        />
      </SceneRig>
    </Canvas>
  )
}
