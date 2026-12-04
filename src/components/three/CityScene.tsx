'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { view } from '@/lib/scroll';

const LENGTH = 160;
const AMBER = '#ffab40', EMBER = '#ff6a2b', BONE = '#ffe9c7', INK = '#07080c';

function seeded(seed: number) { return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; }

/** Procedural window texture: no downloaded 3D assets. */
function windowTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const g = c.getContext('2d')!, r = seeded(11);
  g.fillStyle = '#0d1018'; g.fillRect(0, 0, 64, 128);
  for (let y = 4; y < 124; y += 8) for (let x = 4; x < 60; x += 8) {
    const lit = r();
    g.fillStyle = lit > 0.82 ? (lit > 0.95 ? BONE : AMBER) : '#151926';
    g.fillRect(x, y, 4, 4);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter;
  return t;
}

const wrap = (z: number, travel: number) => ((((z + travel) % LENGTH) + LENGTH) % LENGTH) - LENGTH + 12;

function City({ travel, count }: { travel: React.RefObject<number>; count: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null), caps = useRef<THREE.InstancedMesh>(null);
  const tex = useMemo(windowTexture, []);
  useEffect(() => () => tex.dispose(), [tex]);
  const blocks = useMemo(() => {
    const r = seeded(42);
    return Array.from({ length: count }, (_, i) => {
      const side = i % 2 ? 1 : -1, row = r();
      const w = 1.4 + r() * 2.4, h = 1.5 + r() * r() * 14 + row * 5;
      return { x: side * (6 + w / 2 + row * 22), z: -r() * LENGTH, w, h, d: 1.4 + r() * 2.5 };
    });
  }, [count]);
  const o = useMemo(() => new THREE.Object3D(), []);
  const place = () => {
    blocks.forEach((b, i) => {
      const z = wrap(b.z, travel.current);
      o.position.set(b.x, b.h / 2, z); o.scale.set(b.w, b.h, b.d); o.updateMatrix();
      mesh.current!.setMatrixAt(i, o.matrix);
      o.position.set(b.x, b.h + 0.03, z); o.scale.set(b.w, 0.05, b.d); o.updateMatrix();
      caps.current!.setMatrixAt(i, o.matrix);
    });
    mesh.current!.instanceMatrix.needsUpdate = caps.current!.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(place);
  useFrame(place);
  return (
    <>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
        <boxGeometry /><meshBasicMaterial map={tex} />
      </instancedMesh>
      <instancedMesh ref={caps} args={[undefined, undefined, count]} frustumCulled={false}>
        <boxGeometry /><meshBasicMaterial color="#6b3d1c" />
      </instancedMesh>
    </>
  );
}

/** Road markings, street lamps and passing light trails. */
function Streaks({ travel }: { travel: React.RefObject<number> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const items = useMemo(() => {
    const r = seeded(7), list: { x: number; y: number; z: number; s: [number, number, number]; c: string; v: number }[] = [];
    for (let i = 0; i < 40; i++) list.push({ x: 0, y: 0.02, z: -i * 4, s: [0.09, 0.02, 1.5], c: BONE, v: 1 });
    for (let i = 0; i < 40; i++) list.push({ x: i % 2 ? 4.6 : -4.6, y: 1.7, z: -Math.floor(i / 2) * 8, s: [0.12, 0.12, 0.12], c: AMBER, v: 1 });
    for (let i = 0; i < 40; i++) list.push({ x: i % 2 ? 4.9 : -4.9, y: 0.03, z: -Math.floor(i / 2) * 8, s: [0.04, 0.02, 8], c: '#80451d', v: 1 });
    for (let i = 0; i < 26; i++) { const right = i % 2 === 0; list.push({ x: (right ? 1 : -1) * (1.2 + r() * 2.2), y: 0.25, z: -r() * LENGTH, s: [0.07, 0.05, 2 + r() * 5], c: right ? EMBER : BONE, v: right ? 1.7 : 2.8 }); }
    return list;
  }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  const place = () => items.forEach((it, i) => {
    o.position.set(it.x, it.y, wrap(it.z, travel.current * it.v)); o.scale.set(...it.s); o.updateMatrix();
    mesh.current!.setMatrixAt(i, o.matrix); mesh.current!.instanceMatrix.needsUpdate = true;
  });
  useLayoutEffect(() => {
    const c = new THREE.Color();
    items.forEach((it, i) => mesh.current!.setColorAt(i, c.set(it.c)));
    mesh.current!.instanceColor!.needsUpdate = true;
    place();
  });
  useFrame(place);
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, items.length]} frustumCulled={false}>
      <boxGeometry /><meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

/** The centerpiece: a data core that follows the pointer and can be spun by dragging. */
function Core({ spin, still }: { spin: React.RefObject<{ v: number; drag: boolean }>; still: boolean }) {
  const group = useRef<THREE.Group>(null), shell = useRef<THREE.Mesh>(null), inner = useRef<THREE.Mesh>(null), rings = useRef<THREE.Group>(null);
  const width = useThree((s) => s.size.width), height = useThree((s) => s.size.height);
  const wide = width / height > 1.1;
  useFrame((state, dt) => {
    const g = group.current!; if (still) return;
    const s = spin.current;
    shell.current!.rotation.y += dt * 0.25 + s.v;
    shell.current!.rotation.x += dt * 0.08;
    inner.current!.rotation.y -= dt * 0.6 + s.v * 1.5;
    rings.current!.children.forEach((r, i) => { r.rotation.z += dt * (0.2 + i * 0.12) + s.v * 0.5; });
    s.v *= s.drag ? 0.6 : 0.94;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, view.y * 0.3, 4, dt);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, view.x * 0.45, 4, dt);
    const hero = Math.min(window.scrollY / window.innerHeight, 1);
    g.position.y = (wide ? 5.3 : 5.4) + Math.sin(state.clock.elapsedTime) * 0.15 + hero * 5;
    g.scale.setScalar((wide ? 0.82 : 0.62) * (1 - hero * 0.7));
    g.visible = hero < 0.98;
  });
  return (
    <group ref={group} position={[wide ? 4.9 : 0, wide ? 5.3 : 5.4, 0]} scale={wide ? 0.82 : 0.62}>
      <mesh ref={shell}><icosahedronGeometry args={[1.8, 1]} /><meshBasicMaterial color={AMBER} wireframe transparent opacity={0.75} fog={false} /></mesh>
      <mesh ref={inner}><octahedronGeometry args={[0.85, 0]} /><meshStandardMaterial color={EMBER} emissive={EMBER} emissiveIntensity={0.55} roughness={0.35} metalness={0.4} flatShading fog={false} /></mesh>
      <group ref={rings}>
        {[2.35, 2.75].map((radius, i) => (
          <mesh key={radius} rotation={[1.15 + i * 0.5, i * 0.6, 0]}><torusGeometry args={[radius, 0.012, 6, 120]} /><meshBasicMaterial color={i ? EMBER : BONE} fog={false} /></mesh>
        ))}
      </group>
    </group>
  );
}

function Rig({ travel, still }: { travel: React.RefObject<number>; still: boolean }) {
  useFrame(({ camera }, dt) => {
    if (still) return;
    const d = Math.min(dt, 0.05);
    travel.current += d * (3.5 + Math.min(Math.abs(view.velocity) * 0.8, 30));
    view.velocity *= 0.92;
    const rise = Math.sin(view.progress * Math.PI) * 5;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, view.x * 0.9, 3, d);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 3.2 - view.y * 0.4 + rise, 3, d);
    camera.lookAt(0, 3.2 + rise * 0.35, -14);
  });
  return null;
}

export default function CityScene({ still, active }: { still: boolean; active: boolean }) {
  const travel = useRef(0);
  const spin = useRef({ v: 0, drag: false });
  const small = typeof window !== 'undefined' && window.innerWidth < 768;
  useEffect(() => {
    let last = 0;
    const down = (e: PointerEvent) => { if ((e.target as Element).closest('#top') && !(e.target as Element).closest('a,button')) { spin.current.drag = true; last = e.clientX; } };
    const move = (e: PointerEvent) => { if (spin.current.drag) { spin.current.v = (e.clientX - last) * 0.006; last = e.clientX; } };
    const up = () => { spin.current.drag = false; };
    window.addEventListener('pointerdown', down); window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    return () => { window.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
  }, []);
  return (
    <Canvas dpr={[1, small ? 1.25 : 1.6]} frameloop={still || !active ? 'demand' : 'always'} camera={{ position: [0, 3.2, 12], fov: 55, far: 200 }}
      gl={{ antialias: !small, powerPreference: 'high-performance' }} onCreated={({ camera }) => camera.lookAt(0, 3.2, -14)}>
      <color attach="background" args={[INK]} />
      <fog attach="fog" args={[INK, 16, 95]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[8, 10, 8]} intensity={200} color={BONE} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -60]}><planeGeometry args={[200, 200]} /><meshBasicMaterial color="#090b11" /></mesh>
      <City travel={travel} count={small ? 140 : 300} />
      <Streaks travel={travel} />
      <Core spin={spin} still={still} />
      <Rig travel={travel} still={still} />
    </Canvas>
  );
}
