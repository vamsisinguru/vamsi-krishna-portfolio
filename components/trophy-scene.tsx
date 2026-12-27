"use client";

// The 3D award in the Achievements section. Drag it sideways to spin it.

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef, type PointerEvent, type RefObject } from "react";
import * as THREE from "three";

const ACCENT = "#ff5536";

type Spin = { dragging: boolean; lastX: number; velocity: number; angle: number };

const metal = new THREE.MeshStandardMaterial({ color: "#e3edf5", metalness: 0.92, roughness: 0.2, side: THREE.DoubleSide });
const dark = new THREE.MeshStandardMaterial({ color: "#1b2532", metalness: 0.75, roughness: 0.32 });
const glow = new THREE.MeshBasicMaterial({ color: ACCENT, toneMapped: false });

// The outline of the cup, spun around its centre: [radius, height].
const cupProfile = [
  [0, 0], [0.2, 0.02], [0.34, 0.14], [0.56, 0.42], [0.7, 0.8], [0.75, 1.22],
  [0.82, 1.3], [0.76, 1.36], [0.69, 1.25], [0.62, 0.86], [0.46, 0.5], [0, 0.34]
].map(([x, y]) => new THREE.Vector2(x, y));

function starShape() {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 ? 0.09 : 0.22;
    const angle = (i * Math.PI) / 5 + Math.PI / 2;
    const point = [Math.cos(angle) * radius, Math.sin(angle) * radius] as const;
    if (i === 0) shape.moveTo(...point);
    else shape.lineTo(...point);
  }
  return shape;
}

function plateTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff1ee";
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = "#2a0b06";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "800 50px Arial, sans-serif";
  ctx.fillText("FINALIST", 256, 44);
  ctx.font = "700 30px Arial, sans-serif";
  ctx.fillText("ROUND 3 · 2026", 256, 94);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function Trophy({ spinRef, still }: { spinRef: RefObject<Spin>; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const plate = useMemo(() => plateTexture(), []);
  const star = useMemo(() => starShape(), []);

  useFrame((state, delta) => {
    const s = spinRef.current;
    if (!s.dragging) {
      s.velocity *= Math.exp(-3 * delta);
      s.angle += s.velocity;
      // After a drag, a gentle sway brings the front back into view.
      if (Math.abs(s.velocity) < 0.002) {
        const front = Math.round(s.angle / (Math.PI * 2)) * Math.PI * 2;
        const sway = still ? 0 : Math.sin(state.clock.elapsedTime * 0.7) * 0.55;
        s.angle += (front + sway - s.angle) * Math.min(1, delta * 1.5);
      }
    }
    if (group.current) {
      group.current.rotation.y = s.angle;
      group.current.position.y = still ? 0 : Math.sin(state.clock.elapsedTime * 1.3) * 0.06;
    }
    if (orbit.current && !still) orbit.current.rotation.y = state.clock.elapsedTime * 0.6;
  });

  return (
    <group position={[0, -0.25, 0]}>
      <group ref={group}>
        <mesh position={[0, 0.1, 0]} material={metal}>
          <latheGeometry args={[cupProfile, 64]} />
        </mesh>
        <mesh position={[0, 1.4, 0]} rotation={[Math.PI / 2, 0, 0]} material={glow}>
          <torusGeometry args={[0.79, 0.022, 10, 72]} />
        </mesh>
        {[-1, 1].map(side => (
          <mesh key={side} position={[side * 0.68, 0.9, 0]} rotation={[0, 0, (-side * Math.PI) / 2]} material={metal}>
            <torusGeometry args={[0.36, 0.055, 12, 40, Math.PI]} />
          </mesh>
        ))}
        <mesh position={[0, 0.86, 0.705]} material={glow}>
          <extrudeGeometry args={[star, { depth: 0.07, bevelEnabled: false }]} />
        </mesh>

        {/* stem and base */}
        <mesh position={[0, -0.12, 0]} material={metal}>
          <cylinderGeometry args={[0.1, 0.16, 0.46, 32]} />
        </mesh>
        <mesh position={[0, -0.1, 0]} material={metal}>
          <sphereGeometry args={[0.17, 32, 20]} />
        </mesh>
        <mesh position={[0, -0.42, 0]} material={metal}>
          <cylinderGeometry args={[0.34, 0.46, 0.16, 48]} />
        </mesh>
        <mesh position={[0, -0.77, 0]} material={dark}>
          <boxGeometry args={[1.25, 0.54, 0.86]} />
        </mesh>
        <mesh position={[0, -0.77, 0.436]}>
          <planeGeometry args={[1.06, 0.265]} />
          <meshBasicMaterial map={plate} toneMapped={false} />
        </mesh>
        <mesh position={[0, -1.06, 0]} material={glow}>
          <boxGeometry args={[1.36, 0.04, 0.97]} />
        </mesh>
      </group>

      <group rotation={[0.28, 0, -0.12]} position={[0, 0.55, 0]}>
        <group ref={orbit}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.45, 0.008, 8, 96]} />
            <meshBasicMaterial color={ACCENT} transparent opacity={0.5} toneMapped={false} />
          </mesh>
          {[0, 1, 2].map(i => (
            <mesh key={i} position={[Math.cos((i * Math.PI * 2) / 3) * 1.45, 0, Math.sin((i * Math.PI * 2) / 3) * 1.45]} material={glow}>
              <octahedronGeometry args={[0.07]} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

export default function TrophyScene({ still }: { still: boolean }) {
  const spin = useRef<Spin>({ dragging: false, lastX: 0, velocity: 0, angle: 0 });

  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(spin.current, { dragging: true, lastX: e.clientX, velocity: 0 });
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const s = spin.current;
    if (!s.dragging) return;
    s.velocity = (e.clientX - s.lastX) * 0.012;
    s.angle += s.velocity;
    s.lastX = e.clientX;
  };
  const up = () => {
    spin.current.dragging = false;
  };

  return (
    <div className="trophy-canvas" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <Canvas camera={{ fov: 32, position: [0, 0.9, 6] }} dpr={[1, 1.75]} onCreated={({ camera }) => camera.lookAt(0, 0, 0)}>
        <hemisphereLight args={["#eaf6ff", "#141b26", 0.8]} />
        <directionalLight position={[4, 5, 5]} intensity={1.8} />
        <pointLight position={[-3, 1, 2]} color={ACCENT} intensity={14} />
        <Environment resolution={128} frames={1}>
          <Lightformer intensity={3} position={[0, 4, 4]} scale={[8, 2, 1]} target={[0, 0, 0]} />
          <Lightformer color={ACCENT} intensity={2} position={[-5, 0, 2]} scale={[2, 6, 1]} target={[0, 0, 0]} />
          <Lightformer intensity={1.6} position={[5, 1, 1]} scale={[1.5, 6, 1]} target={[0, 0, 0]} />
        </Environment>
        <Trophy spinRef={spin} still={still} />
      </Canvas>
    </div>
  );
}
