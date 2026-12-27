"use client";

// The interactive 3D map. Everything is built from simple shapes, so there are
// no model files to download.

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Environment, Lightformer, Line, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { STATIONS, type Insets, type Station, type StationId } from "./stations";

const ACCENT = "#5ef2ee";
const BG = "#0a0d12";

/* ---------- camera math ---------- */

const PITCH = THREE.MathUtils.degToRad(40);
const SIN = Math.sin(PITCH);
const COS = Math.cos(PITCH);
const R2 = Math.SQRT1_2;

// Direction from the point we look at towards the camera.
const DIR = new THREE.Vector3(COS * R2, SIN, COS * R2);
const RIGHT = new THREE.Vector3(R2, 0, -R2);
const FORWARD = DIR.clone().negate();
const UP = new THREE.Vector3().crossVectors(RIGHT, FORWARD);
const GROUND_AWAY = new THREE.Vector3(-R2, 0, -R2);

function toWorld(u: number, v: number, y = 0) {
  const depth = v / SIN;
  return new THREE.Vector3((u + depth) * R2, y, (-u + depth) * R2);
}

function computeView(
  focus: StationId | null,
  insets: Insets,
  tall: boolean,
  width: number,
  height: number,
  fov: number
) {
  const list = focus ? STATIONS.filter(s => s.id === focus) : STATIONS;
  const half = focus ? 3.4 : tall ? 3 : 2.9;
  const points: THREE.Vector3[] = [];

  list.forEach(s => {
    const [u, v] = tall ? s.tall : s.wide;
    for (const du of [-half, half]) {
      points.push(toWorld(u + du, v + 3, 0));
      points.push(toWorld(u + du * 0.7, v - 0.6, 4));
    }
  });

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  points.forEach(p => {
    const x = p.dot(RIGHT);
    const y = p.dot(UP);
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  });

  const target = RIGHT.clone()
    .multiplyScalar((minX + maxX) / 2)
    .addScaledVector(GROUND_AWAY, (minY + maxY) / 2 / SIN);

  const availW = Math.max(160, width - insets.left - insets.right);
  const availH = Math.max(140, height - insets.top - insets.bottom);
  const tanV = Math.tan(THREE.MathUtils.degToRad(fov) / 2);
  const tanX = tanV * (width / height) * (availW / width);
  const tanY = tanV * (availH / height);

  let distance = 14;
  const q = new THREE.Vector3();
  points.forEach(p => {
    q.copy(p).sub(target);
    const z = q.dot(FORWARD);
    distance = Math.max(
      distance,
      Math.abs(q.dot(RIGHT)) / tanX - z,
      Math.abs(q.dot(UP)) / tanY - z
    );
  });

  // Step back a little from a single object so its surroundings stay visible.
  if (focus) distance *= tall ? 1.15 : 1.45;

  return {
    target,
    distance,
    offsetX: -(insets.left + availW / 2 - width / 2),
    offsetY: -(insets.top + availH / 2 - height / 2)
  };
}

function CameraRig({
  focus,
  insets,
  tall,
  still
}: {
  focus: StationId | null;
  insets: Insets;
  tall: boolean;
  still: boolean;
}) {
  const size = useThree(s => s.size);
  const goal = computeView(focus, insets, tall, size.width, size.height, 24);
  const now = useRef<ReturnType<typeof computeView> | null>(null);
  const born = useRef<number | null>(null);
  const turn = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!now.current) {
      now.current = {
        ...goal,
        target: goal.target.clone(),
        distance: goal.distance * (still ? 1 : 1.5)
      };
    }
    const c = now.current;
    const k = still ? 1 : 1 - Math.exp(-3.2 * Math.min(delta, 0.05));
    c.target.lerp(goal.target, k);
    c.distance += (goal.distance - c.distance) * k;
    c.offsetX += (goal.offsetX - c.offsetX) * k;
    c.offsetY += (goal.offsetY - c.offsetY) * k;

    const camera = state.camera as THREE.PerspectiveCamera;
    const time = state.clock.elapsedTime;
    born.current ??= time;
    const intro = still ? 0 : Math.pow(1 - Math.min((time - born.current) / 2.6, 1), 3);
    // Phones sway gently by themselves; on laptops the mouse turns the map.
    const wantX = still ? 0 : tall ? Math.sin(time * 0.35) * 0.55 : state.pointer.x;
    const wantY = still || tall ? 0 : state.pointer.y;
    turn.current.x += (wantX - turn.current.x) * k;
    turn.current.y += (wantY - turn.current.y) * k;
    const amount = focus ? 0.5 : 1;
    const dir = DIR.clone()
      .applyAxisAngle(RIGHT, turn.current.y * 0.07 * amount - intro * 0.35)
      .applyAxisAngle(THREE.Object3D.DEFAULT_UP, turn.current.x * 0.13 * amount + intro * 0.7);
    camera.position.copy(c.target).addScaledVector(dir, c.distance);
    camera.lookAt(c.target);
    camera.setViewOffset(
      size.width,
      size.height,
      c.offsetX,
      c.offsetY,
      size.width,
      size.height
    );

    const fog = state.scene.fog as THREE.Fog | null;
    if (fog) {
      fog.near = c.distance + 6;
      fog.far = c.distance + 55;
    }
  });

  return null;
}

/* ---------- textures drawn in the browser ---------- */

function makeTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d")!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

const floorTexture = makeTexture(256, 256, ctx => {
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(94, 242, 238,0.075)";
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(220, 232, 240,0.38)";
  for (const x of [0, 256]) {
    for (const y of [0, 256]) {
      ctx.beginPath();
      ctx.moveTo(x - 9, y - 9);
      ctx.lineTo(x + 9, y + 9);
      ctx.moveTo(x + 9, y - 9);
      ctx.lineTo(x - 9, y + 9);
      ctx.stroke();
    }
  }
});
floorTexture.wrapS = floorTexture.wrapT = THREE.RepeatWrapping;
floorTexture.repeat.set(80, 80);

const glowTexture = makeTexture(128, 128, ctx => {
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255, 255, 255,1)");
  g.addColorStop(0.45, "rgba(255, 255, 255,0.3)");
  g.addColorStop(1, "rgba(255, 255, 255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
});

const padTexture = makeTexture(256, 256, ctx => {
  ctx.fillStyle = "rgba(255, 255, 255,0.42)";
  ctx.fillRect(6, 6, 244, 244);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 244, 244);
});

function drawLabel(ctx: CanvasRenderingContext2D, text: string) {
  ctx.clearRect(0, 0, 768, 160);
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#ffffff";
  ctx.font = `800 ${text.length > 9 ? 60 : 68}px Manrope, Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.letterSpacing = "5px";
  const word = text.toUpperCase();
  ctx.fillText(word, 384, 84);
  const half = ctx.measureText(word).width / 2 + 40;
  ctx.lineWidth = 8;
  for (const side of [-1, 1]) {
    const x = 384 + side * half;
    for (const end of [-1, 1]) {
      const y = 80 + end * 44;
      ctx.beginPath();
      ctx.moveTo(x - side * 26, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y - end * 22);
      ctx.stroke();
    }
  }
}

function useLabelTexture(text: string) {
  const texture = useMemo(
    () => makeTexture(768, 160, ctx => drawLabel(ctx, text)),
    [text]
  );
  useEffect(() => {
    // Redraw once the web font has arrived.
    document.fonts.load("800 68px Manrope").then(() => {
      const canvas = texture.image as HTMLCanvasElement;
      drawLabel(canvas.getContext("2d")!, text);
      texture.needsUpdate = true;
    });
  }, [text, texture]);
  return texture;
}

/* ---------- shared materials ---------- */

const mat = {
  dark: new THREE.MeshStandardMaterial({ color: "#28313d", metalness: 0.65, roughness: 0.38 }),
  body: new THREE.MeshStandardMaterial({ color: "#404d5e", metalness: 0.55, roughness: 0.42 }),
  steel: new THREE.MeshStandardMaterial({ color: "#c3ccd4", metalness: 0.7, roughness: 0.32 }),
  deck: new THREE.MeshStandardMaterial({ color: "#2b3a4c", metalness: 0.45, roughness: 0.5 }),
  glow: new THREE.MeshBasicMaterial({ color: ACCENT, toneMapped: false }),
  dim: new THREE.MeshBasicMaterial({ color: "#1d5a66", toneMapped: false }),
  white: new THREE.MeshBasicMaterial({ color: "#e6ffff", toneMapped: false }),
  holo: new THREE.MeshBasicMaterial({
    color: ACCENT,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    toneMapped: false
  })
};

type Vec = [number, number, number];

function Box({
  size,
  at,
  m = mat.dark,
  round = 0,
  rotation
}: {
  size: Vec;
  at: Vec;
  m?: THREE.Material;
  round?: number;
  rotation?: Vec;
}) {
  if (round) {
    return (
      <RoundedBox
        args={size}
        radius={round}
        smoothness={3}
        position={at}
        rotation={rotation}
        material={m}
      />
    );
  }
  return (
    <mesh position={at} rotation={rotation} material={m}>
      <boxGeometry args={size} />
    </mesh>
  );
}

function Cyl({
  args,
  at,
  m = mat.dark,
  rotation
}: {
  args: [number, number, number, number?];
  at: Vec;
  m?: THREE.Material;
  rotation?: Vec;
}) {
  return (
    <mesh position={at} rotation={rotation} material={m}>
      <cylinderGeometry args={[args[0], args[1], args[2], args[3] ?? 32]} />
    </mesh>
  );
}

function Ring({ r, tube = 0.035, at, m = mat.glow }: { r: number; tube?: number; at: Vec; m?: THREE.Material }) {
  return (
    <mesh position={at} rotation={[Math.PI / 2, 0, 0]} material={m}>
      <torusGeometry args={[r, tube, 8, 64]} />
    </mesh>
  );
}

function Glow({ size, at, opacity = 0.35 }: { size: number; at: Vec; opacity?: number }) {
  return (
    <mesh position={at} rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial
        map={glowTexture}
        color={ACCENT}
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

// Calls `update` every frame with the time in seconds. Frozen for reduced motion.
function useTick(still: boolean, update: (t: number) => void) {
  useFrame(state => update(still ? 0 : state.clock.elapsedTime));
}

/* ---------- the seven objects ---------- */

const human = (color: string, roughness = 0.75) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness: 0 });

const look = {
  skin: human("#c98d62", 0.6),
  hair: human("#1a120d", 0.85),
  shirt: human("#a9cdf0"),
  jeans: human("#2f4468"),
  shoe: human("#17120f", 0.5),
  eye: human("#120c08", 0.3)
};

// One arm, hinged at the shoulder. A waving arm swings from side to side.
function Arm({ side, wave, seated, still }: { side: number; wave: boolean; seated: boolean; still: boolean }) {
  const arm = useRef<THREE.Group>(null);
  useTick(still, t => {
    if (arm.current && wave) arm.current.rotation.z = side * (2.45 + Math.sin(t * 6) * 0.28);
  });
  return (
    <group ref={arm} position={[side * 0.29, 1.3, 0]} rotation={[wave || !seated ? 0 : -0.7, 0, side * (wave ? 2.45 : 0.16)]}>
      <mesh position={[0, -0.17, 0]} material={look.shirt}>
        <capsuleGeometry args={[0.085, 0.24, 4, 10]} />
      </mesh>
      <mesh position={[0, -0.43, 0]} material={look.skin}>
        <capsuleGeometry args={[0.065, 0.18, 4, 10]} />
      </mesh>
      <mesh position={[0, -0.6, 0]} material={look.skin}>
        <sphereGeometry args={[0.085, 12, 10]} />
      </mesh>
    </group>
  );
}

// A small person facing the visitor.
function Person({ at, seated = false, wave = false, still }: { at: Vec; seated?: boolean; wave?: boolean; still: boolean }) {
  return (
    <group position={at} scale={1.15}>
      <mesh position={[0, 1.07, 0]} scale={[1, 1, 0.72]} material={look.shirt}>
        <capsuleGeometry args={[0.25, 0.32, 6, 16]} />
      </mesh>
      <Cyl args={[0.08, 0.09, 0.14]} at={[0, 1.47, 0]} m={look.skin} />
      <group position={[0, 1.7, 0]}>
        <mesh scale={[0.95, 1.08, 0.95]} material={look.skin}>
          <sphereGeometry args={[0.21, 28, 22]} />
        </mesh>
        <mesh position={[0, 0.025, -0.012]} rotation={[-0.42, 0, 0]} material={look.hair}>
          <sphereGeometry args={[0.232, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        </mesh>
        {/* short beard around the chin */}
        <mesh scale={[0.95, 1.08, 0.95]} material={look.hair}>
          <sphereGeometry args={[0.216, 24, 12, Math.PI * 0.08, Math.PI * 0.84, Math.PI * 0.66, Math.PI * 0.34]} />
        </mesh>
        {[-0.072, 0.072].map(x => (
          <mesh key={x} position={[x, 0.015, 0.193]} material={look.eye}>
            <sphereGeometry args={[0.022, 10, 8]} />
          </mesh>
        ))}
        <mesh position={[0, -0.04, 0.205]} material={look.skin}>
          <sphereGeometry args={[0.032, 10, 8]} />
        </mesh>
      </group>
      {[-1, 1].map(side => (
        <Arm key={side} side={side} wave={wave && side === 1} seated={seated} still={still} />
      ))}
      {[-0.13, 0.13].map(x =>
        seated ? (
          <group key={x}>
            <Box size={[0.19, 0.19, 0.6]} at={[x, 0.7, 0.22]} m={look.jeans} round={0.07} />
            <Box size={[0.17, 0.62, 0.17]} at={[x, 0.39, 0.46]} m={look.jeans} round={0.06} />
            <Box size={[0.19, 0.11, 0.3]} at={[x, 0.08, 0.52]} m={look.shoe} round={0.04} />
          </group>
        ) : (
          <group key={x}>
            <Box size={[0.2, 0.76, 0.21]} at={[x, 0.45, 0]} m={look.jeans} round={0.07} />
            <Box size={[0.21, 0.12, 0.32]} at={[x, 0.06, 0.05]} m={look.shoe} round={0.04} />
          </group>
        )
      )}
    </group>
  );
}

function AboutModel({ still }: { still: boolean }) {
  return (
    <group>
      <Cyl args={[2.1, 2.2, 0.12, 48]} at={[0, 0.06, 0]} />
      <Ring r={2.1} at={[0, 0.13, 0]} />
      <Box size={[2.8, 0.14, 1.1]} at={[0, 1.02, -0.55]} m={mat.body} round={0.05} />
      {[-1.25, 1.25].map(x => (
        <Box key={x} size={[0.14, 0.9, 0.9]} at={[x, 0.55, -0.55]} />
      ))}
      <group position={[-0.45, 1.65, -0.85]} rotation={[0, 0.18, 0]}>
        <Box size={[1.25, 0.8, 0.08]} at={[0, 0, 0]} />
        <Box size={[1.13, 0.68, 0.02]} at={[0, 0, 0.05]} m={mat.dim} />
        {[0.2, 0.06, -0.08, -0.22].map((y, i) => (
          <Box
            key={y}
            size={[0.75 - (i % 2) * 0.3, 0.045, 0.02]}
            at={[-0.14 - (i % 2) * 0.1, y, 0.07]}
            m={mat.glow}
          />
        ))}
      </group>
      <group position={[0.8, 1.55, -0.8]} rotation={[0, -0.28, 0]}>
        <Box size={[0.85, 0.62, 0.08]} at={[0, 0, 0]} />
        <Box size={[0.73, 0.5, 0.02]} at={[0, 0, 0.05]} m={mat.glow} />
      </group>
      <Box size={[0.9, 0.05, 0.35]} at={[0, 1.12, -0.28]} m={mat.glow} />
      {/* the chair is turned towards the visitor */}
      <group position={[0, 0, 0.55]}>
        <Box size={[0.75, 0.12, 0.7]} at={[0, 0.54, 0]} round={0.05} />
        <Box size={[0.75, 0.9, 0.12]} at={[0, 1.05, -0.38]} round={0.05} />
        <Cyl args={[0.07, 0.07, 0.5]} at={[0, 0.3, 0]} m={mat.steel} />
        <Person at={[0, -0.08, -0.04]} seated wave still={still} />
      </group>
    </group>
  );
}

function SkillsModel({ still }: { still: boolean }) {
  const turret = useRef<THREE.Group>(null);
  const shoulder = useRef<THREE.Group>(null);
  const elbow = useRef<THREE.Group>(null);
  const cube = useRef<THREE.Mesh>(null);
  const orbit = useRef<THREE.Group>(null);
  useTick(still, t => {
    if (turret.current) turret.current.rotation.y = Math.sin(t * 0.6) * 0.45;
    if (shoulder.current) shoulder.current.rotation.z = -0.35 + Math.sin(t * 1.2) * 0.18;
    if (elbow.current) elbow.current.rotation.z = -1.35 + Math.sin(t * 1.2 + 1) * 0.22;
    if (cube.current) cube.current.rotation.y = t * 0.8;
    if (orbit.current) orbit.current.rotation.y = t * 0.35;
  });
  return (
    <group>
      <Cyl args={[2.1, 2.2, 0.18, 48]} at={[0, 0.09, 0]} m={mat.body} />
      <Ring r={1.75} at={[0, 0.2, 0]} />
      <group position={[-0.7, 0.18, 0]}>
        <Cyl args={[0.6, 0.72, 0.45]} at={[0, 0.22, 0]} />
        <group ref={turret}>
          <Cyl args={[0.4, 0.45, 0.35]} at={[0, 0.6, 0]} m={mat.steel} />
          <group ref={shoulder} position={[0, 0.8, 0]}>
            <Box size={[0.3, 1.45, 0.3]} at={[0, 0.68, 0]} round={0.1} />
            <Cyl args={[0.24, 0.24, 0.45]} at={[0, 1.4, 0]} rotation={[Math.PI / 2, 0, 0]} m={mat.steel} />
            <group ref={elbow} position={[0, 1.4, 0]}>
              <Box size={[0.22, 1.25, 0.22]} at={[0, 0.58, 0]} round={0.08} />
              <Cyl args={[0.14, 0.14, 0.34]} at={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]} m={mat.glow} />
              {[-0.13, 0.13].map(x => (
                <Box key={x} size={[0.07, 0.38, 0.12]} at={[x, 1.42, 0]} m={mat.steel} />
              ))}
            </group>
          </group>
        </group>
      </group>
      <Box size={[1.1, 0.45, 1.1]} at={[1, 0.4, 0.25]} round={0.08} />
      <mesh ref={cube} position={[1, 1.05, 0.25]} material={mat.white}>
        <boxGeometry args={[0.65, 0.65, 0.65]} />
      </mesh>
      <Glow size={2.6} at={[1, 0.64, 0.25]} opacity={0.6} />
      {/* four orbiting blocks: one for each skill group */}
      <group ref={orbit} position={[0, 2.7, 0]}>
        {[0, 1, 2, 3].map(i => (
          <Box
            key={i}
            size={[0.2, 0.2, 0.2]}
            at={[Math.cos((i * Math.PI) / 2) * 1.8, 0, Math.sin((i * Math.PI) / 2) * 1.8]}
            m={mat.glow}
          />
        ))}
      </group>
    </group>
  );
}

const RACKS: [number, number][] = [
  [0, -1.45], [1, -1.45], [2, -1.45],
  [0, -0.15], [1, -0.15], [2, -0.15],
  [1, 1.15], [2, 1.15]
];

function ProjectsModel({ still, selected }: { still: boolean; selected: number | null }) {
  const lights = useRef<THREE.Group>(null);
  useTick(still, t => {
    lights.current?.children.forEach((child, i) => {
      child.visible = still || Math.sin(t * 2.4 + i * 1.9) > -0.55;
    });
  });
  return (
    <group>
      {/* each column of racks stands for one project */}
      {RACKS.map(([column, z]) => {
        const x = -1.45 + column * 1.45;
        const on = selected === column;
        return (
          <group key={`${column}${z}`} position={[x, 0, z]}>
            <Box size={[0.95, 2.3, 0.8]} at={[0, 1.15, 0]} round={0.04} m={on ? mat.body : mat.dark} />
            <Box size={[0.95, 0.06, 0.8]} at={[0, 2.34, 0]} m={on ? mat.glow : mat.body} />
            {[1.85, 1.6, 1.35, 1.1].map(y => (
              <Box key={y} size={[0.55, 0.045, 0.02]} at={[-0.08, y, 0.41]} m={on ? mat.glow : mat.dim} />
            ))}
          </group>
        );
      })}
      <group ref={lights}>
        {RACKS.map(([column, z]) => (
          <Box key={`${column}${z}`} size={[0.09, 0.09, 0.03]} at={[-1.14 + column * 1.45, 0.75, z + 0.42]} m={mat.glow} />
        ))}
      </group>
      <Person at={[-1.95, 0, 1.55]} still={still} />
      <Box size={[0.1, 1.1, 0.1]} at={[-1.25, 0.55, 1.25]} m={mat.steel} />
      <Box size={[0.75, 0.5, 0.06]} at={[-1.25, 1.25, 1.22]} rotation={[-0.45, -0.5, 0]} m={mat.white} />
      <Glow size={2.4} at={[-1.3, 0.03, 1.4]} />
    </group>
  );
}

function ExperienceModel({ still }: { still: boolean }) {
  const bars = useRef<THREE.Group>(null);
  useTick(still, t => {
    bars.current?.children.forEach((bar, i) => {
      const h = 0.55 + i * 0.16 + Math.sin(t * 1.6 + i) * 0.2;
      bar.scale.y = h;
      bar.position.y = h / 2;
    });
  });
  return (
    <group>
      {[-1.5, 1.5].map(x => (
        <group key={x}>
          <Box size={[0.18, 1, 0.18]} at={[x, 0.5, 0]} m={mat.steel} />
          <Box size={[0.3, 0.12, 1.3]} at={[x, 0.06, 0]} />
        </group>
      ))}
      <group position={[0, 1.15, 0]} rotation={[0.28, 0, 0]}>
        <Box size={[3.7, 0.16, 2]} at={[0, 0, 0]} round={0.05} />
        <Box size={[3.4, 0.02, 1.75]} at={[0, 0.1, 0]} m={mat.dim} />
        {[-1.2, -0.4, 0.4, 1.2].map(x => (
          <Box key={x} size={[0.55, 0.02, 0.08]} at={[x, 0.12, 0.62]} m={mat.glow} />
        ))}
        {/* holographic data chart for the data analyst internships */}
        <group ref={bars} position={[0, 0.2, -0.1]}>
          {[-1.1, -0.55, 0, 0.55, 1.1].map(x => (
            <mesh key={x} position={[x, 0.4, 0]} material={mat.holo}>
              <boxGeometry args={[0.3, 1, 0.3]} />
            </mesh>
          ))}
        </group>
      </group>
      <Person at={[-1.95, 0, 0.95]} still={still} />
      <Glow size={4.6} at={[0, 0.03, 0]} opacity={0.28} />
    </group>
  );
}

function AchievementsModel({ still }: { still: boolean }) {
  const cup = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Group>(null);
  useTick(still, t => {
    if (cup.current) {
      cup.current.rotation.y = t * 0.7;
      cup.current.position.y = 1.75 + Math.sin(t * 1.4) * 0.12;
    }
    if (halo.current) halo.current.rotation.x = Math.sin(t * 0.9) * 0.22;
  });
  return (
    <group>
      <Cyl args={[1.7, 1.9, 0.35, 48]} at={[0, 0.18, 0]} />
      <Ring r={1.45} tube={0.06} at={[0, 0.37, 0]} />
      <Cyl args={[0.5, 0.5, 0.05]} at={[0, 0.38, 0]} m={mat.white} />
      <Glow size={3.6} at={[0, 0.42, 0]} opacity={0.5} />
      <group ref={cup} position={[0, 1.75, 0]}>
        <Cyl args={[0.66, 0.28, 0.85]} at={[0, 0.32, 0]} m={mat.steel} />
        <Ring r={0.66} at={[0, 0.76, 0]} />
        <Cyl args={[0.1, 0.1, 0.45]} at={[0, -0.3, 0]} m={mat.steel} />
        <Cyl args={[0.34, 0.45, 0.22]} at={[0, -0.6, 0]} />
        {[-1, 1].map(side => (
          <mesh key={side} position={[side * 0.6, 0.4, 0]} rotation={[0, 0, side * -Math.PI / 2]} material={mat.steel}>
            <torusGeometry args={[0.26, 0.055, 8, 24, Math.PI]} />
          </mesh>
        ))}
      </group>
      <group ref={halo} position={[0, 1.9, 0]}>
        <Ring r={1.3} tube={0.025} at={[0, 0, 0]} />
      </group>
    </group>
  );
}

function ResumeModel({ still }: { still: boolean }) {
  const sheet = useRef<THREE.Group>(null);
  useTick(still, t => {
    if (sheet.current) sheet.current.position.y = 2.15 + Math.sin(t * 1.3) * 0.14;
  });
  return (
    <group>
      <Box size={[1.15, 2.4, 1.6]} at={[1.15, 1.2, -0.3]} round={0.08} />
      {[1.9, 1.7, 1.5].map(y => (
        <Box key={y} size={[0.7, 0.05, 0.02]} at={[1.15, y, 0.52]} m={mat.glow} />
      ))}
      <Box size={[1.9, 1.05, 1.2]} at={[-0.55, 0.52, 0]} m={mat.steel} round={0.07} />
      <Box size={[0.8, 0.07, 0.03]} at={[-0.9, 0.7, 0.62]} m={mat.dark} />
      <Box size={[1.5, 0.07, 0.6]} at={[-0.4, 0.06, 1.05]} m={mat.glow} />
      {/* the floating resume page */}
      <group ref={sheet} position={[-0.55, 2.15, 0]} rotation={[-0.15, 0.1, 0]}>
        <Box size={[1.2, 1.55, 0.05]} at={[0, 0, 0]} m={mat.white} />
        <Box size={[0.34, 0.34, 0.02]} at={[-0.28, 0.45, 0.04]} m={mat.dim} />
        {[0.5, 0.36, 0.04, -0.12, -0.28, -0.44, -0.6].map((y, i) => (
          <Box key={y} size={[i < 2 ? 0.42 : 0.9 - (i % 3) * 0.14, 0.055, 0.02]} at={[i < 2 ? 0.2 : -(i % 3) * 0.07, y, 0.04]} m={mat.dim} />
        ))}
      </group>
      <Glow size={4} at={[-0.3, 0.03, 0.4]} opacity={0.3} />
    </group>
  );
}

function ContactModel({ still }: { still: boolean }) {
  const dish = useRef<THREE.Group>(null);
  const waves = useRef<THREE.Group>(null);
  useTick(still, t => {
    if (dish.current) dish.current.rotation.y = Math.sin(t * 0.45) * 0.55;
    waves.current?.children.forEach((child, i) => {
      const p = (t * 0.45 + i / 3) % 1;
      child.scale.setScalar(0.35 + p * 1.3);
      const material = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      material.opacity = 0.8 * (1 - p);
    });
  });
  return (
    <group>
      <Cyl args={[1.15, 1.35, 0.4]} at={[0, 0.2, 0]} />
      <Ring r={1.2} at={[0, 0.3, 0]} />
      <Cyl args={[0.42, 0.55, 0.85]} at={[0, 0.82, 0]} m={mat.steel} />
      <group ref={dish} position={[0, 1.9, 0]}>
        <group rotation={[0.85, 0, 0]}>
          <mesh position={[0, 1.55, 0]}>
            <sphereGeometry args={[1.7, 40, 14, 0, Math.PI * 2, Math.PI - 0.95, 0.95]} />
            <meshStandardMaterial color="#26303c" metalness={0.7} roughness={0.35} side={THREE.DoubleSide} />
          </mesh>
          <Ring r={1.38} tube={0.05} at={[0, 0.56, 0]} m={mat.steel} />
          <Ring r={0.75} at={[0, 0.04, 0]} />
          <Cyl args={[0.04, 0.04, 0.95]} at={[0, 0.35, 0]} m={mat.steel} />
          <mesh position={[0, 0.85, 0]} material={mat.glow}>
            <sphereGeometry args={[0.15, 16, 12]} />
          </mesh>
          <group ref={waves} position={[0, 1.25, 0]}>
            {[0, 1, 2].map(i => (
              <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.55, 0.02, 6, 48]} />
                <meshBasicMaterial color={ACCENT} transparent depthWrite={false} toneMapped={false} />
              </mesh>
            ))}
          </group>
        </group>
      </group>
    </group>
  );
}

/* ---------- a station: object + floor pad + label + click area ---------- */

const DECK = 0.55; // platform height

function Platform() {
  return (
    <group position={[0, 0, 0.2]}>
      <Box size={[5.3, DECK, 5.5]} at={[0, DECK / 2, 0]} m={mat.deck} round={0.12} />
      <Box size={[4.9, 0.05, 0.05]} at={[0, DECK * 0.45, 2.76]} m={mat.glow} />
      <Box size={[0.05, 0.05, 5.1]} at={[2.66, DECK * 0.45, 0]} m={mat.glow} />
    </group>
  );
}

function StationNode({
  station,
  order,
  tall,
  still,
  highlighted,
  onSelect,
  onHover,
  children
}: {
  station: Station;
  order: number;
  tall: boolean;
  still: boolean;
  highlighted: boolean;
  onSelect: (id: StationId) => void;
  onHover: (id: StationId | null) => void;
  children: ReactNode;
}) {
  const [u, v] = tall ? station.tall : station.wide;
  const label = useLabelTexture(station.label);
  const labelMaterial = useRef<THREE.MeshBasicMaterial>(null);
  const pad = useRef<THREE.MeshBasicMaterial>(null);
  const object = useRef<THREE.Group>(null);
  const rise = useRef<THREE.Group>(null);
  const born = useRef<number | null>(null);
  const scale = tall ? 1.55 : 1.4;

  useFrame((state, delta) => {
    const k = still ? 1 : 1 - Math.exp(-8 * delta);
    born.current ??= state.clock.elapsedTime;
    const t = still ? 1 : THREE.MathUtils.clamp((state.clock.elapsedTime - born.current - 0.2 - order * 0.16) / 0.9, 0, 1);
    if (rise.current) rise.current.position.y = -Math.pow(1 - t, 3) * 5;
    if (pad.current) pad.current.opacity += ((highlighted ? 0.5 : 0.04) - pad.current.opacity) * k;
    if (object.current) object.current.position.y += (DECK + (highlighted ? 0.25 : 0) - object.current.position.y) * k;
    labelMaterial.current?.color.set(highlighted ? ACCENT : "#ffffff");
  });

  return (
    <group
      position={toWorld(u, v)}
      rotation={[0, Math.PI / 4, 0]}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        if (e.delta < 10) onSelect(station.id);
      }}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        onHover(station.id);
      }}
      onPointerOut={() => onHover(null)}
    >
      <Glow size={9} at={[0, 0.015, 0.2]} opacity={0.16} />
      <group ref={rise}>
        <Platform />
        <mesh position={[0, DECK + 0.015, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.9, 5.1]} />
          <meshBasicMaterial ref={pad} map={padTexture} color={ACCENT} transparent opacity={0.04} depthWrite={false} toneMapped={false} />
        </mesh>
        <group ref={object} position={[0, DECK, 0]} scale={1.22}>
          {children}
        </group>
      </group>
      <mesh position={[0, 0.06, 3.8]} rotation={[-Math.PI / 2, 0, 0]} scale={scale}>
        <planeGeometry args={[5.3, 1.1]} />
        <meshBasicMaterial ref={labelMaterial} map={label} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      {/* invisible, finger-friendly click area */}
      <mesh position={[0, 1.4, 0.4]} visible={false}>
        <boxGeometry args={[4.6, 2.8, 4.6]} />
      </mesh>
    </group>
  );
}

/* ---------- center chip and circuit lines ---------- */

const chipTexture = makeTexture(256, 256, ctx => {
  ctx.fillStyle = "#e6ffff";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "#1c8f93";
  ctx.lineWidth = 8;
  ctx.strokeRect(22, 22, 212, 212);
  ctx.fillStyle = "#06363a";
  ctx.font = "800 108px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("VK", 128, 136);
});

function Chip() {
  return (
    <group>
      <Glow size={9} at={[0, 0.03, 0]} opacity={0.45} />
      <Box size={[3, 0.18, 3]} at={[0, 0.09, 0]} m={mat.glow} round={0.06} />
      <Box size={[2.65, 0.22, 2.65]} at={[0, 0.2, 0]} round={0.05} />
      <Box size={[1.9, 0.5, 1.9]} at={[0, 0.52, 0]} m={mat.body} round={0.06} />
      {[-0.8, -0.56, -0.32, -0.08, 0.16, 0.4, 0.64, 0.82].map(o => (
        <group key={o}>
          <Box size={[0.08, 0.22, 2.25]} at={[o, 0.45, 0]} m={mat.steel} />
          <Box size={[2.25, 0.22, 0.08]} at={[0, 0.45, o]} m={mat.steel} />
        </group>
      ))}
      <Box size={[1.45, 0.12, 1.45]} at={[0, 0.83, 0]} />
      <mesh position={[0, 0.9, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 4]}>
        <planeGeometry args={[1.05, 1.05]} />
        <meshBasicMaterial map={chipTexture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Circuit({
  end,
  index,
  highlighted,
  still
}: {
  end: THREE.Vector3;
  index: number;
  highlighted: boolean;
  still: boolean;
}) {
  const offset = (index - 3) * 0.24;
  const y = 0.035;
  const points =
    Math.abs(end.x) > Math.abs(end.z)
      ? [
          new THREE.Vector3(0, y, offset),
          new THREE.Vector3(end.x * 0.55, y, offset),
          new THREE.Vector3(end.x * 0.55, y, end.z),
          new THREE.Vector3(end.x, y, end.z)
        ]
      : [
          new THREE.Vector3(offset, y, 0),
          new THREE.Vector3(offset, y, end.z * 0.55),
          new THREE.Vector3(end.x, y, end.z * 0.55),
          new THREE.Vector3(end.x, y, end.z)
        ];
  const pulse = useRef<THREE.Mesh>(null);

  useTick(still, t => {
    if (!pulse.current) return;
    const lengths = points.slice(1).map((p, i) => p.distanceTo(points[i]));
    const total = lengths.reduce((a, b) => a + b, 0);
    let travelled = ((t * (highlighted ? 0.6 : 0.22) + index * 0.17) % 1) * total;
    let i = 0;
    while (i < lengths.length - 1 && travelled > lengths[i]) travelled -= lengths[i++];
    pulse.current.position.lerpVectors(points[i], points[i + 1], lengths[i] ? travelled / lengths[i] : 0);
  });

  return (
    <group>
      <Line points={points} color={ACCENT} lineWidth={highlighted ? 2.8 : 1.5} transparent opacity={highlighted ? 1 : 0.62} />
      <mesh ref={pulse} material={mat.white} visible={!still}>
        <boxGeometry args={[0.24, 0.08, 0.24]} />
      </mesh>
    </group>
  );
}

/* ---------- the scene ---------- */

export type MapSceneProps = {
  active: StationId | null;
  focus: StationId | null;
  hovered: StationId | null;
  project: number;
  insets: Insets;
  tall: boolean;
  still: boolean;
  onSelect: (id: StationId) => void;
  onHover: (id: StationId | null) => void;
  onReady: () => void;
};

export default function MapScene({
  active,
  focus,
  hovered,
  project,
  insets,
  tall,
  still,
  onSelect,
  onHover,
  onReady
}: MapSceneProps) {
  const lit = (id: StationId) => id === hovered || id === active || id === focus;

  const model = (id: StationId) => {
    switch (id) {
      case "about":
        return <AboutModel still={still} />;
      case "skills":
        return <SkillsModel still={still} />;
      case "projects":
        return <ProjectsModel still={still} selected={active === "projects" ? project : null} />;
      case "experience":
        return <ExperienceModel still={still} />;
      case "achievements":
        return <AchievementsModel still={still} />;
      case "resume":
        return <ResumeModel still={still} />;
      case "contact":
        return <ContactModel still={still} />;
    }
  };

  return (
    <Canvas
      camera={{ fov: 24, near: 1, far: 600, position: [40, 34, 40] }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={onReady}
    >
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 60, 120]} />
      <CameraRig focus={active ?? focus} insets={insets} tall={tall} still={still} />

      <hemisphereLight args={["#eaf6ff", "#141b26", 1.6]} />
      <directionalLight position={[8, 14, 6]} intensity={2.6} />
      <pointLight position={[0, 4, 0]} color={ACCENT} intensity={30} distance={16} />
      <Environment resolution={64} frames={1}>
        <Lightformer intensity={2} position={[0, 8, 4]} scale={[12, 4, 1]} target={[0, 0, 0]} />
        <Lightformer color={ACCENT} intensity={1.4} position={[-9, 3, -4]} scale={[4, 8, 1]} target={[0, 0, 0]} />
        <Lightformer intensity={1} position={[9, 2, 6]} scale={[3, 6, 1]} target={[0, 0, 0]} />
      </Environment>

      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[240, 240]} />
        <meshBasicMaterial map={floorTexture} toneMapped={false} />
      </mesh>

      <Chip />

      {STATIONS.map((station, i) => {
        const [u, v] = tall ? station.tall : station.wide;
        return (
          <group key={station.id}>
            <Circuit end={toWorld(u, v)} index={i} highlighted={lit(station.id)} still={still} />
            <StationNode
              station={station}
              order={i}
              tall={tall}
              still={still}
              highlighted={lit(station.id)}
              onSelect={onSelect}
              onHover={onHover}
            >
              {model(station.id)}
            </StationNode>
          </group>
        );
      })}
    </Canvas>
  );
}
