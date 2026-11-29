import { Component, Suspense, type ErrorInfo, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer, Sparkles } from '@react-three/drei'
import { CameraRig } from '@/components/canvas/CameraRig'
import { CircuitBoard } from '@/components/canvas/CircuitBoard'
import { FloatingChips } from '@/components/canvas/FloatingChips'
import { HoloRing } from '@/components/canvas/HoloRing'
import { PLATFORM_TOP_Y, Platform } from '@/components/canvas/Platform'
import { PortraitPanel } from '@/components/canvas/PortraitPanel'
import { SceneRig } from '@/components/canvas/SceneRig'
import { SignalRing } from '@/components/canvas/SignalRing'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import type { Vec3 } from '@/types'

const CAMERA_POSITION: Vec3 = [0, 3.0, 9.6]
const CAMERA_TARGET: Vec3 = [0, 1.75, 0]
const PORTRAIT_HEIGHT = 4.1

class PortraitBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn(
      'Portrait could not be loaded. Check public/images/balaji-cutout.png.',
      error,
      info.componentStack,
    )
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

interface HeroSceneProps {
  active: boolean
  animated: boolean
}

export default function HeroScene({ active, animated }: HeroSceneProps) {
  const compact = useMediaQuery('(max-width: 767px)')
  const wide = useMediaQuery('(min-width: 1280px)')

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={compact ? [1, 1.5] : [1, 1.75]}
      camera={{ position: CAMERA_POSITION, fov: 36, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <fog attach="fog" args={['#02040a', 11, 22]} />

      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 3]} intensity={0.8} color="#a5c4ff" />
      <pointLight position={[-3, 1.5, 3]} intensity={5} distance={9} color="#8b5cf6" />
      <pointLight position={[0, 0.8, 2.2]} intensity={6} distance={6} color="#22d3ee" />
      <pointLight position={[0, 4, -4]} intensity={8} distance={10} color="#8b5cf6" />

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

      <CameraRig
        base={CAMERA_POSITION}
        target={CAMERA_TARGET}
        animated={animated}
      />

      <SceneRig
        animated={animated}
        spinSpeed={0.05}
        yaw={0}
        desktopOffset={wide ? 0.2 : 0.27}
        fixed={
          <>
            <Platform animated={animated} />

            <PortraitBoundary>
              <Suspense fallback={null}>
                <group position-y={PLATFORM_TOP_Y}>
                  <PortraitPanel
                    animated={animated}
                    height={PORTRAIT_HEIGHT}
                    cutout
                  />
                </group>
              </Suspense>
            </PortraitBoundary>

            <group position={[0, 0, -0.9]}>
              <HoloRing
                radius={2.5}
                color="#22d3ee"
                speed={0.35}
                animated={animated}
                y={2.45}
                tilt={[0, 0, 0]}
                arc={Math.PI * 1.5}
                opacity={0.75}
              />
              <HoloRing
                radius={2.15}
                color="#8b5cf6"
                speed={-0.5}
                animated={animated}
                y={2.45}
                tilt={[0, 0, 0]}
                arc={Math.PI * 1.1}
                opacity={0.6}
              />
            </group>

            <HoloRing
              radius={3.1}
              color="#22d3ee"
              speed={0.4}
              animated={animated}
              y={1.6}
              tilt={[Math.PI / 2 + 0.5, 0, 0]}
              arc={Math.PI * 1.6}
              opacity={0.8}
            />
            <HoloRing
              radius={3.9}
              color="#8b5cf6"
              speed={-0.3}
              animated={animated}
              y={1.1}
              tilt={[Math.PI / 2 + 0.22, 0, 0]}
              arc={Math.PI * 1.3}
              opacity={0.55}
            />

            <FloatingChips animated={animated} count={compact ? 5 : 8} />
          </>
        }
      >
        <CircuitBoard animated={animated} />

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
          count={compact ? 45 : 70}
          scale={[11, 4.5, 11]}
          size={2}
          speed={animated ? 0.35 : 0}
          opacity={0.6}
          color="#67e8f9"
          position={[0, 2, 0]}
        />
      </SceneRig>
    </Canvas>
  )
}