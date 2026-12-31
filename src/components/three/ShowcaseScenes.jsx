import { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { createCardTexture, createVinylTextures, createSleeveTexture } from './textures';

function ExhibitionLights() {
  return (
    <>
      <ambientLight intensity={0.86} color="#fff6e6" />
      <directionalLight
        position={[4.5, 5.8, 5]}
        intensity={1.48}
        color="#fff4df"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4.5, 2, -2]} intensity={0.58} color="#b2c4d2" />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.55}
          position={[0, 4.5, 3]}
          rotation={[Math.PI / 3, 0, 0]}
          scale={[8, 4, 1]}
          color="#fffaf0"
        />
        <Lightformer
          form="ring"
          intensity={0.95}
          position={[-4, 1.5, 1]}
          rotation={[0, Math.PI / 2, 0]}
          scale={5}
          color="#e5b79f"
        />
      </Environment>
    </>
  );
}

/**
 * Showcase 01 — Sculpted glass & warm tungsten lightbulb surrounded by orbiting idea cards.
 */
export function IdeaGeneratorScene() {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const orbitRef = useRef(null);
  const { pointer } = useThree();

  const cards = useMemo(
    () => [
      createCardTexture({
        eyebrow: 'ANGLE 01',
        title: 'Late-Night 35mm',
        lines: ['Intimate transit study', 'Natural rain foley'],
        accent: '#c96f4e',
      }),
      createCardTexture({
        eyebrow: 'ANGLE 02',
        title: 'Minimal Hook',
        lines: ['Lead with silence', 'Hold title card 2s'],
        accent: '#7f8f5a',
      }),
      createCardTexture({
        eyebrow: 'ANGLE 03',
        title: 'Visual World',
        lines: ['Warm tungsten tones', 'Subtle analog grain'],
        accent: '#e5b79f',
        dark: true,
      }),
    ],
    []
  );

  useEffect(() => {
    return () => cards.forEach((tex) => tex.dispose());
  }, [cards]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        pointer.x * 0.25,
        3.2,
        dt
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        -pointer.y * 0.14,
        3.2,
        dt
      );
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.35;
      coreRef.current.position.y = 0.22 + Math.sin(t * 1.1) * 0.08;
    }
    if (orbitRef.current) {
      orbitRef.current.rotation.y = t * 0.18;
    }
  });

  return (
    <>
      <ExhibitionLights />
      <group ref={groupRef} position={[0, -0.05, 0]}>
        <mesh position={[0, -1.32, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.5, 1.62, 0.2, 48]} />
          <meshStandardMaterial color="#f3e6d4" roughness={0.68} />
        </mesh>

        <group ref={coreRef} position={[0, 0.22, 0]}>
          <mesh position={[0, 0.28, 0]} castShadow>
            <sphereGeometry args={[0.78, 48, 48]} />
            <meshPhysicalMaterial
              color="#fff5df"
              roughness={0.16}
              metalness={0.04}
              transmission={0.52}
              thickness={0.8}
              ior={1.45}
            />
          </mesh>
          <mesh position={[0, 0.26, 0]}>
            <octahedronGeometry args={[0.3, 0]} />
            <meshStandardMaterial
              color="#c96f4e"
              emissive="#e09a64"
              emissiveIntensity={0.48}
              roughness={0.22}
              metalness={0.2}
            />
          </mesh>
          <mesh position={[0, -0.52, 0]} castShadow>
            <cylinderGeometry args={[0.38, 0.3, 0.38, 32]} />
            <meshStandardMaterial color="#1c1a1f" roughness={0.48} metalness={0.24} />
          </mesh>
          <mesh position={[0, -0.78, 0]} castShadow>
            <cylinderGeometry args={[0.28, 0.2, 0.18, 24]} />
            <meshStandardMaterial color="#d3c3a3" roughness={0.42} metalness={0.28} />
          </mesh>
        </group>

        <mesh rotation={[Math.PI * 0.44, 0.22, 0]}>
          <torusGeometry args={[1.58, 0.014, 14, 96]} />
          <meshStandardMaterial color="#c9beaa" roughness={0.45} metalness={0.15} />
        </mesh>
        <mesh rotation={[Math.PI * 0.56, -0.35, 0.15]}>
          <torusGeometry args={[1.92, 0.012, 14, 96]} />
          <meshStandardMaterial color="#6f8fa0" roughness={0.4} metalness={0.16} />
        </mesh>

        <group ref={orbitRef}>
          {[
            { pos: [1.62, 0.55, 0.45], rot: [0.05, -0.42, 0.04], tex: cards[0] },
            { pos: [-1.58, -0.1, 0.6], rot: [-0.04, 0.48, -0.05], tex: cards[1] },
            { pos: [0.15, -0.55, -1.55], rot: [0.04, Math.PI - 0.15, 0.03], tex: cards[2] },
          ].map((c, idx) => (
            <group key={idx} position={c.pos} rotation={c.rot}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[1.18, 0.74, 0.038]} />
                <meshStandardMaterial color={idx === 2 ? '#1c1a1f' : '#fffdf8'} roughness={0.55} />
              </mesh>
              <mesh position={[0, 0, 0.021]}>
                <planeGeometry args={[1.14, 0.7]} />
                <meshStandardMaterial map={c.tex} roughness={0.5} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      <ContactShadows position={[0, -1.44, 0]} opacity={0.26} scale={7} blur={2.4} far={4} color="#2b241d" />
    </>
  );
}

/**
 * Showcase 02 — Layered paper slabs for titles, descriptions & hashtags.
 */
export function ContentStudioScene() {
  const groupRef = useRef(null);
  const { pointer } = useThree();

  const panels = useMemo(
    () => [
      createCardTexture({
        eyebrow: 'TITLES · 01–05',
        title: 'The Last Train Home',
        lines: ['01  After the city sleeps', '02  2:14 AM · 35mm session'],
        accent: '#c96f4e',
        width: 560,
        height: 360,
      }),
      createCardTexture({
        eyebrow: 'DESCRIPTION',
        title: 'Publish-ready voice',
        lines: ['Opening story hook', 'Credits & grounded CTA'],
        accent: '#7f8f5a',
        width: 560,
        height: 360,
      }),
      createCardTexture({
        eyebrow: 'HASHTAGS · 12',
        title: '#IndieFilm #35mm',
        lines: ['#AnalogSynth  #ShortFilm', '#MusicVideo  #Midnight'],
        accent: '#e5b79f',
        dark: true,
        width: 560,
        height: 360,
      }),
    ],
    []
  );

  useEffect(() => {
    return () => panels.forEach((tex) => tex.dispose());
  }, [panels]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      -0.22 + pointer.x * 0.22,
      3.4,
      dt
    );
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      0.06 - pointer.y * 0.14,
      3.4,
      dt
    );
    groupRef.current.position.y = Math.sin(t * 0.75) * 0.06;
  });

  return (
    <>
      <ExhibitionLights />
      <group ref={groupRef} position={[0, 0.05, 0]}>
        <mesh position={[0, 0, -0.95]} receiveShadow>
          <boxGeometry args={[3.4, 2.3, 0.06]} />
          <meshStandardMaterial color="#e7dfd0" roughness={0.78} />
        </mesh>

        <group position={[-0.78, 0.56, 0.55]} rotation={[0.04, 0.18, -0.02]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.95, 1.24, 0.06]} />
            <meshStandardMaterial color="#fffdf8" roughness={0.54} />
          </mesh>
          <mesh position={[0, 0, 0.033]}>
            <planeGeometry args={[1.9, 1.19]} />
            <meshStandardMaterial map={panels[0]} roughness={0.5} />
          </mesh>
        </group>

        <group position={[0.88, -0.08, 0.05]} rotation={[-0.02, -0.22, 0.02]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.88, 1.2, 0.055]} />
            <meshStandardMaterial color="#f3e6d4" roughness={0.56} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[1.83, 1.15]} />
            <meshStandardMaterial map={panels[1]} roughness={0.5} />
          </mesh>
        </group>

        <group position={[-0.25, -0.78, 0.92]} rotation={[0.08, 0.08, 0.03]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.72, 1.08, 0.05]} />
            <meshStandardMaterial color="#1c1a1f" roughness={0.44} />
          </mesh>
          <mesh position={[0, 0, 0.028]}>
            <planeGeometry args={[1.67, 1.03]} />
            <meshStandardMaterial map={panels[2]} roughness={0.42} />
          </mesh>
        </group>

        <mesh position={[1.45, 0.92, -0.35]} castShadow>
          <boxGeometry args={[0.16, 0.95, 0.16]} />
          <meshStandardMaterial color="#c96f4e" roughness={0.38} metalness={0.08} />
        </mesh>
      </group>

      <ContactShadows position={[0, -1.55, 0]} opacity={0.25} scale={7.5} blur={2.4} far={4} color="#2b241d" />
    </>
  );
}

/**
 * Showcase 03 — Archival vinyl sleeve & disc with stepped editorial timeline bars.
 */
export function ReleaseToolkitScene() {
  const groupRef = useRef(null);
  const discRef = useRef(null);
  const { pointer } = useThree();

  const textures = useMemo(() => {
    return {
      vinyl: createVinylTextures(),
      sleeve: createSleeveTexture({
        catalog: 'FOLIO 03 / KIT',
        title: 'Release\nReady',
        footer: 'TIMELINE · COPY · PRINT',
      }),
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.vinyl.map.dispose();
      textures.vinyl.bumpMap.dispose();
      textures.sleeve.dispose();
    };
  }, [textures]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        -0.25 + pointer.x * 0.24,
        3.2,
        dt
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        0.12 - pointer.y * 0.12,
        3.2,
        dt
      );
    }
    if (discRef.current) {
      discRef.current.rotation.y += dt * 0.3;
    }
  });

  const timelineSteps = [
    { x: -1.15, h: 0.22, w: 0.9, z: 1.05, color: '#e5b79f' },
    { x: -0.05, h: 0.34, w: 1.05, z: 1.05, color: '#6f8fa0' },
    { x: 1.15, h: 0.46, w: 0.95, z: 1.05, color: '#17213a' },
  ];

  return (
    <>
      <ExhibitionLights />
      <group ref={groupRef} position={[0, -0.1, 0]}>
        <mesh position={[0, -1.24, 0]} receiveShadow castShadow>
          <boxGeometry args={[3.9, 0.22, 2.8]} />
          <meshStandardMaterial color="#f3e6d4" roughness={0.72} />
        </mesh>

        <group position={[-0.65, 0.05, -0.18]} rotation={[0, 0.18, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.95, 1.95, 0.1]} />
            <meshStandardMaterial color="#ede4d2" roughness={0.62} />
          </mesh>
          <mesh position={[0, 0, 0.053]}>
            <planeGeometry args={[1.92, 1.92]} />
            <meshStandardMaterial map={textures.sleeve} roughness={0.56} />
          </mesh>
        </group>

        <group position={[0.62, 0.05, -0.28]} rotation={[Math.PI / 2, 0, 0.12]}>
          <group ref={discRef}>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[0.96, 0.96, 0.04, 72]} />
              <meshStandardMaterial color="#1c1a1f" roughness={0.28} metalness={0.5} />
            </mesh>
            <mesh position={[0, 0.022, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.95, 72]} />
              <meshStandardMaterial
                map={textures.vinyl.map}
                bumpMap={textures.vinyl.bumpMap}
                bumpScale={0.015}
                roughness={0.24}
                metalness={0.45}
              />
            </mesh>
          </group>
        </group>

        {timelineSteps.map((step, i) => (
          <mesh key={i} position={[step.x, -1.13 + step.h / 2, step.z]} castShadow receiveShadow>
            <boxGeometry args={[step.w, step.h, 0.28]} />
            <meshStandardMaterial color={step.color} roughness={0.42} metalness={0.08} />
          </mesh>
        ))}
      </group>

      <ContactShadows position={[0, -1.36, 0]} opacity={0.26} scale={7} blur={2.4} far={4} color="#2b241d" />
    </>
  );
}

/**
 * Closing Visual — Warm archival vinyl monolith framed by a brushed brass/sand ring.
 */
export function ClosingInstallationScene() {
  const groupRef = useRef(null);
  const discRef = useRef(null);
  const { pointer } = useThree();

  const vinyl = useMemo(() => createVinylTextures(), []);

  useEffect(() => {
    return () => {
      vinyl.map.dispose();
      vinyl.bumpMap.dispose();
    };
  }, [vinyl]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        pointer.x * 0.28,
        2.8,
        dt
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        -pointer.y * 0.14 + 0.06,
        2.8,
        dt
      );
    }
    if (discRef.current) {
      discRef.current.rotation.y += dt * 0.28;
    }
  });

  return (
    <>
      <ExhibitionLights />
      <group ref={groupRef} position={[0, 0.05, 0]}>
        <mesh position={[0, 0, -0.35]}>
          <torusGeometry args={[1.76, 0.036, 24, 96]} />
          <meshStandardMaterial color="#d3c3a3" roughness={0.42} metalness={0.24} />
        </mesh>
        <group rotation={[Math.PI / 2 - 0.12, 0, 0]}>
          <group ref={discRef}>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[1.46, 1.46, 0.055, 96]} />
              <meshStandardMaterial color="#1c1a1f" roughness={0.26} metalness={0.5} />
            </mesh>
            <mesh position={[0, 0.029, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[1.45, 96]} />
              <meshStandardMaterial
                map={vinyl.map}
                bumpMap={vinyl.bumpMap}
                bumpScale={0.018}
                roughness={0.22}
                metalness={0.46}
              />
            </mesh>
            <mesh position={[0, -0.029, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <circleGeometry args={[1.45, 96]} />
              <meshStandardMaterial
                map={vinyl.map}
                bumpMap={vinyl.bumpMap}
                bumpScale={0.018}
                roughness={0.22}
                metalness={0.46}
              />
            </mesh>
          </group>
        </group>
      </group>

      <ContactShadows position={[0, -1.75, 0]} opacity={0.26} scale={6.5} blur={2.4} far={4} color="#2b241d" />
    </>
  );
}
