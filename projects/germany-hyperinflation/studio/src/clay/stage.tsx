// Cinematic stage for the clay documentary world: perspective camera on keyframes, mood lighting, fog, CSS sky, grade.
import React, {useLayoutEffect} from 'react';
import * as THREE from 'three';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from './three-canvas';
import {V3, lerp3, sm, P} from './parts';

export type Key = {t: number; pos: V3; at: V3; fov?: number};
export type Mood = 'day' | 'dusk' | 'cold' | 'night' | 'studio' | 'grey';
const MOODS: Record<Mood, {sky: string; fog: string; near: number; far: number; sun: string; si: number; sp: V3; hemi: [string, string, number]; amb: number; grade: string}> = {
  day: {sky: 'linear-gradient(180deg,#a9c3cf 0%,#d9d5c4 55%,#e7d6b5 100%)', fog: '#d9d1bd', near: 26, far: 90, sun: '#ffe2b8', si: 2.4, sp: [-14, 20, 12], hemi: ['#f3eadb', '#8a7a62', 1.1], amb: 0.25, grade: 'saturate(.82) contrast(1.06) sepia(.12)'},
  dusk: {sky: 'linear-gradient(180deg,#3e4a66 0%,#a8707a 45%,#e8a06a 80%,#f0c08a 100%)', fog: '#b58a78', near: 20, far: 75, sun: '#ffb27a', si: 2.2, sp: [-20, 9, 8], hemi: ['#ffd2b0', '#4a3a4a', 0.9], amb: 0.2, grade: 'saturate(.9) contrast(1.08)'},
  cold: {sky: 'linear-gradient(180deg,#7f8d9c 0%,#b9c0c4 60%,#cfcfc8 100%)', fog: '#b9bfc2', near: 18, far: 70, sun: '#dfe8f2', si: 1.5, sp: [-10, 16, 14], hemi: ['#dfe6ee', '#5f6670', 1.0], amb: 0.3, grade: 'saturate(.6) contrast(1.08) brightness(.95)'},
  night: {sky: 'linear-gradient(180deg,#070b14 0%,#121d2e 60%,#1f2b3a 100%)', fog: '#101826', near: 14, far: 60, sun: '#b9cdee', si: 1.8, sp: [-8, 14, 10], hemi: ['#6f86b0', '#0c0f16', 0.9], amb: 0.22, grade: 'saturate(.85) contrast(1.1)'},
  studio: {sky: 'radial-gradient(ellipse at 50% 40%,#3a2f27 0%,#16110e 75%)', fog: '#1a1410', near: 30, far: 90, sun: '#ffd9a8', si: 2.6, sp: [-6, 14, 10], hemi: ['#ffe9cc', '#2a201a', 0.7], amb: 0.15, grade: 'contrast(1.05)'},
  grey: {sky: 'linear-gradient(180deg,#5d6066 0%,#8d8b86 60%,#a19c92 100%)', fog: '#8f8c86', near: 16, far: 65, sun: '#e9e2d6', si: 1.4, sp: [-12, 15, 10], hemi: ['#d8d2c8', '#4a4640', 0.9], amb: 0.28, grade: 'saturate(.55) contrast(1.1)'},
};

export const camAt = (keys: Key[], t: number): Key => {
  if (t <= keys[0].t) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b.t) { const k = sm((t - a.t) / (b.t - a.t)); return {t, pos: lerp3(a.pos, b.pos, k), at: lerp3(a.at, b.at, k), fov: (a.fov ?? 34) + ((b.fov ?? 34) - (a.fov ?? 34)) * k}; }
  }
  return keys[keys.length - 1];
};

const Rig: React.FC<{keys: Key[]; t: number; shake?: number}> = ({keys, t, shake = 0}) => {
  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const c = camAt(keys, t);
  useLayoutEffect(() => {
    const j = shake ? [Math.sin(t * 37) * shake, Math.sin(t * 29 + 1) * shake, 0] : [0, 0, 0];
    cam.position.set(c.pos[0] + j[0], c.pos[1] + j[1], c.pos[2]);
    cam.lookAt(c.at[0], c.at[1], c.at[2]);
    cam.fov = c.fov ?? 34; cam.near = 0.1; cam.far = 400; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  });
  return null;
};

const Lights: React.FC<{m: Mood; sun?: number}> = ({m, sun = 1}) => {
  const M = MOODS[m];
  return <>
    <hemisphereLight args={[M.hemi[0], M.hemi[1], M.hemi[2]]} />
    <ambientLight intensity={M.amb} />
    <directionalLight position={M.sp} intensity={M.si * sun} color={M.sun} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
      shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={22} shadow-camera-bottom={-22} shadow-camera-far={90} shadow-bias={-0.0004} shadow-normalBias={0.03} />
    <fog attach="fog" args={[M.fog, M.near, M.far]} />
  </>;
};

/** One 3D shot. `t` = seconds since the shot started (pass from the parent Sequence frame). */
export const ClayShot: React.FC<{mood?: Mood; keys: Key[]; shake?: number; sun?: number; grade?: string; children: (t: number) => React.ReactNode; overlay?: React.ReactNode}> = ({mood = 'day', keys, shake, sun, grade, children, overlay}) => {
  const f = useCurrentFrame(); const {width, height} = useVideoConfig(); const t = f / 30; const M = MOODS[mood];
  return <AbsoluteFill style={{background: M.sky}}>
    <AbsoluteFill style={{filter: grade ?? M.grade}}>
      <ThreeCanvas width={width} height={height} shadows camera={{fov: 34, position: [0, 5, 14]}} gl={{antialias: true, alpha: true, preserveDrawingBuffer: true}}>
        <Rig keys={keys} t={t} shake={shake} />
        <Lights m={mood} sun={sun} />
        {children(t)}
      </ThreeCanvas>
    </AbsoluteFill>
    {overlay}
    <Img src={staticFile(`tex/grain${Math.floor(f / 3) % 4}.png`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18, pointerEvents: 'none'}} />
    <AbsoluteFill style={{pointerEvents: 'none', boxShadow: 'inset 0 0 260px rgba(0,0,0,.6)'}} />
  </AbsoluteFill>;
};

export const Ground: React.FC<{color?: string; size?: number}> = ({color = P.ground, size = 260}) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[size, size]} /><meshStandardMaterial color={color} roughness={0.95} /></mesh>
);
