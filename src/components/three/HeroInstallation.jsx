import { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import {
  createVinylTextures,
  createFilmFrameTexture,
  createCardTexture,
} from './textures';

function usePrefersReducedMotion() {
  const ref = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    ref.current = mq.matches;
    const onChange = (e) => {
      ref.current = e.matches;
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return ref;
}

function StudioLighting() {
  return (
    <>
      <ambientLight intensity={0.85} color="#fff6e6" />
      <directionalLight
        position={[5.5, 6.8, 5.2]}
        intensity={1.55}
        color="#fff4df"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
      <directionalLight position={[-5, 2.5, -2.5]} intensity={0.62} color="#b2c4d2" />
      <pointLight position={[2.8, 1.8, 3.2]} intensity={0.5} color="#ffd68c" distance={9} />

      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.7}
          position={[0, 5, 3]}
          rotation={[Math.PI / 3, 0, 0]}
          scale={[10, 4, 1]}
          color="#fffaf0"
        />
        <Lightformer
          form="ring"
          intensity={1.0}
          position={[-4, 2, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={5}
          color="#e5b79f"
        />
        <Lightformer
          form="rect"
          intensity={0.95}
          position={[5, 0, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[6, 6, 1]}
          color="#b2c4d2"
        />
      </Environment>
    </>
  );
}

function AudioWaveformSculpture({ reducedMotion }) {
  const barsRef = useRef([]);
  const count = 13;

  const baseHeights = useMemo(
    () => [0.22, 0.36, 0.54, 0.38, 0.72, 0.94, 0.64, 0.84, 0.48, 0.62, 0.34, 0.44, 0.24],
    []
  );

  useFrame(({ clock }) => {
    if (reducedMotion.current) return;
    const t = clock.getElapsedTime();
    barsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const wave = 1 + Math.sin(t * 2.1 + idx * 0.55) * 0.26 + Math.cos(t * 1.1 - idx * 0.3) * 0.1;
      mesh.scale.y = Math.max(0.35, wave);
    });
  });

  return (
    <group position={[-1.55, -0.78, 1.05]} rotation={[0.04, 0.38, 0]}>
      <mesh position={[0, -0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.62, 0.08, 0.34]} />
        <meshStandardMaterial color="#fffdf8" roughness={0.55} metalness={0.02} />
      </mesh>
      {baseHeights.map((h, i) => {
        const x = (i - (count - 1) / 2) * 0.115;
        const barColor = i >= 4 && i <= 8 ? '#c96f4e' : i % 2 === 0 ? '#1c1a1f' : '#7f8f5a';
        return (
          <mesh
            key={i}
            ref={(el) => {
              barsRef.current[i] = el;
            }}
            position={[x, h * 0.5, 0]}
            castShadow
          >
            <boxGeometry args={[0.058, h, 0.09]} />
            <meshStandardMaterial color={barColor} roughness={0.36} metalness={0.14} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function HeroInstallation({ scrollProgress }) {
  const rootRef = useRef(null);
  const vinylRef = useRef(null);
  const filmRef = useRef(null);
  const cardTopRef = useRef(null);
  const cardBottomRef = useRef(null);
  const archRef = useRef(null);
  const entranceRef = useRef(0);
  const reducedMotion = usePrefersReducedMotion();
  const { pointer } = useThree();

  const textures = useMemo(() => {
    const vinyl = createVinylTextures();
    const film = createFilmFrameTexture();
    const cardTop = createCardTexture({
      eyebrow: 'RELEASE KIT',
      title: '5 Titles · 12 Tags',
      lines: ['Publish-ready copy', 'Thumbnail direction'],
      accent: '#c96f4e',
      dark: false,
    });
    const cardBottom = createCardTexture({
      eyebrow: 'CREATIVE NOTE',
      title: 'Quiet Opening',
      lines: ['Hold the first frame', 'before the beat drops.'],
      accent: '#e5b79f',
      dark: true,
    });
    return { vinyl, film, cardTop, cardBottom };
  }, []);

  useEffect(() => {
    return () => {
      textures.vinyl.map.dispose();
      textures.vinyl.bumpMap.dispose();
      textures.film.dispose();
      textures.cardTop.dispose();
      textures.cardBottom.dispose();
    };
  }, [textures]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const s = scrollProgress?.current ?? 0;

    entranceRef.current = THREE.MathUtils.damp(entranceRef.current, 1, 2.2, dt);
    const ease = 1 - Math.pow(1 - entranceRef.current, 3);

    if (rootRef.current) {
      const targetRotY = reducedMotion.current ? -0.1 : pointer.x * 0.24 - 0.08 + s * 0.45;
      const targetRotX = reducedMotion.current ? 0.06 : -pointer.y * 0.14 + 0.06 - s * 0.15;
      const targetPosY = (1 - ease) * -0.85 + s * 0.5;

      rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetRotY, 3.6, dt);
      rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetRotX, 3.6, dt);
      rootRef.current.position.y = THREE.MathUtils.damp(rootRef.current.position.y, targetPosY, 4, dt);
      rootRef.current.scale.setScalar(0.88 + ease * 0.12);
    }

    if (vinylRef.current && !reducedMotion.current) {
      vinylRef.current.rotation.y += dt * 0.34;
    }

    if (!reducedMotion.current) {
      if (filmRef.current) {
        filmRef.current.position.y = 0.72 + Math.sin(t * 0.85) * 0.08;
        filmRef.current.rotation.y = -0.34 + Math.sin(t * 0.5) * 0.04;
      }
      if (cardTopRef.current) {
        cardTopRef.current.position.y = 1.18 + Math.sin(t * 1.05 + 1.2) * 0.09;
      }
      if (cardBottomRef.current) {
        cardBottomRef.current.position.y = -0.82 + Math.sin(t * 0.9 + 2.4) * 0.07;
      }
      if (archRef.current) {
        archRef.current.rotation.z = Math.sin(t * 0.35) * 0.03;
      }
    }
  });

  return (
    <>
      <StudioLighting />

      <group ref={rootRef} position={[0.1, 0, 0]}>
        {/* Archival paper-plaster plinth */}
        <mesh position={[0, -1.62, -0.15]} receiveShadow castShadow>
          <cylinderGeometry args={[2.35, 2.52, 0.24, 64]} />
          <meshStandardMaterial color="#f3e6d4" roughness={0.72} metalness={0.02} />
        </mesh>

        {/* Fine terracotta plinth trim ring */}
        <mesh position={[0, -1.495, -0.15]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.12, 2.18, 80]} />
          <meshStandardMaterial color="#c96f4e" roughness={0.45} metalness={0.08} />
        </mesh>

        {/* Background architectural arch */}
        <group ref={archRef} position={[0, 0.08, -0.95]}>
          <mesh castShadow>
            <torusGeometry args={[2.18, 0.055, 24, 96]} />
            <meshStandardMaterial color="#d3c3a3" roughness={0.5} metalness={0.14} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI * 0.15]}>
            <torusGeometry args={[1.82, 0.018, 16, 80, Math.PI * 1.35]} />
            <meshStandardMaterial color="#6f8fa0" roughness={0.38} metalness={0.2} />
          </mesh>
        </group>

        {/* CENTERPIECE: Realistic 3D Vinyl Record */}
        <group position={[0.12, 0.06, -0.05]} rotation={[Math.PI / 2 - 0.18, 0.08, 0.14]}>
          <group ref={vinylRef}>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[1.48, 1.48, 0.052, 96]} />
              <meshStandardMaterial color="#1c1a1f" roughness={0.28} metalness={0.5} />
            </mesh>
            <mesh position={[0, 0.027, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[1.47, 96]} />
              <meshStandardMaterial
                map={textures.vinyl.map}
                bumpMap={textures.vinyl.bumpMap}
                bumpScale={0.018}
                roughness={0.24}
                metalness={0.46}
              />
            </mesh>
            <mesh position={[0, -0.027, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <circleGeometry args={[1.47, 96]} />
              <meshStandardMaterial
                map={textures.vinyl.map}
                bumpMap={textures.vinyl.bumpMap}
                bumpScale={0.016}
                roughness={0.24}
                metalness={0.46}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[1.478, 0.018, 14, 96]} />
              <meshStandardMaterial color="#2a262c" roughness={0.22} metalness={0.58} />
            </mesh>
          </group>
        </group>

        {/* FLOATING CINEMATIC FILM FRAME */}
        <group ref={filmRef} position={[-1.42, 0.72, 0.42]} rotation={[0.06, -0.34, 0.05]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.76, 1.16, 0.075]} />
            <meshStandardMaterial color="#1c1a1f" roughness={0.42} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.041]}>
            <planeGeometry args={[1.56, 0.96]} />
            <meshStandardMaterial map={textures.film} roughness={0.24} metalness={0.06} />
          </mesh>
          {[-0.62, -0.31, 0, 0.31, 0.62].map((x) => (
            <mesh key={`top-${x}`} position={[x, 0.535, 0.04]}>
              <boxGeometry args={[0.12, 0.036, 0.01]} />
              <meshStandardMaterial color="#f7f0e0" roughness={0.6} />
            </mesh>
          ))}
          {[-0.62, -0.31, 0, 0.31, 0.62].map((x) => (
            <mesh key={`bot-${x}`} position={[x, -0.535, 0.04]}>
              <boxGeometry args={[0.12, 0.036, 0.01]} />
              <meshStandardMaterial color="#f7f0e0" roughness={0.6} />
            </mesh>
          ))}
        </group>

        {/* 3D AUDIO WAVEFORM SCULPTURE */}
        <AudioWaveformSculpture reducedMotion={reducedMotion} />

        {/* FLOATING ARCHIVAL METADATA PANEL — TOP RIGHT */}
        <group ref={cardTopRef} position={[1.58, 1.18, 0.65]} rotation={[-0.04, -0.26, -0.04]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.28, 0.8, 0.042]} />
            <meshStandardMaterial color="#fffdf8" roughness={0.55} metalness={0.02} />
          </mesh>
          <mesh position={[0, 0, 0.023]}>
            <planeGeometry args={[1.24, 0.76]} />
            <meshStandardMaterial map={textures.cardTop} roughness={0.5} metalness={0.02} />
          </mesh>
        </group>

        {/* FLOATING ARCHIVAL METADATA PANEL — BOTTOM RIGHT */}
        <group ref={cardBottomRef} position={[1.48, -0.82, 0.92]} rotation={[0.06, -0.22, 0.03]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.22, 0.76, 0.04]} />
            <meshStandardMaterial color="#1c1a1f" roughness={0.42} metalness={0.14} />
          </mesh>
          <mesh position={[0, 0, 0.022]}>
            <planeGeometry args={[1.18, 0.72]} />
            <meshStandardMaterial map={textures.cardBottom} roughness={0.42} metalness={0.05} />
          </mesh>
        </group>

        {/* Matte terracotta sphere accent */}
        <mesh position={[-0.65, 1.48, -0.35]} castShadow>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial color="#c96f4e" roughness={0.32} metalness={0.08} />
        </mesh>
      </group>

      <ContactShadows
        position={[0, -1.78, 0]}
        opacity={0.28}
        scale={9}
        blur={2.4}
        far={5}
        color="#2b241d"
      />
    </>
  );
}
