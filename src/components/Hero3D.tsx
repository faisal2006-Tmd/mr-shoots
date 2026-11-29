import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, Sparkles, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { CAMERA_GLB } from "../config";

type Props = { vf: boolean; onF: (f: string) => void; mob: boolean; low: boolean };

function Glb({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

function Body() {
  const body = { color: "#1a1a1a", metalness: 0.85, roughness: 0.32 };
  const dark = { color: "#070707", metalness: 0.6, roughness: 0.5 };
  const lens = (r: number, l: number, z: number, m: typeof body) => (
    <mesh position={[0.5, 0, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[r, r, l, 48]} />
      <meshStandardMaterial {...m} />
    </mesh>
  );
  return (
    <>
      <mesh castShadow><boxGeometry args={[3, 1.9, 1.9]} /><meshStandardMaterial {...body} /></mesh>
      <mesh position={[-0.5, 1.2, 0]}><boxGeometry args={[1.2, 0.5, 1]} /><meshStandardMaterial {...dark} /></mesh>
      {[-0.9, 0.3].map((x) => (
        <mesh key={x} position={[x, 1.35, -0.4]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.55, 0.55, 0.25, 32]} /><meshStandardMaterial {...dark} />
        </mesh>
      ))}
      {[-1.1, -0.7, -0.3].map((y) => (
        <mesh key={y} position={[-1.52, y, 0.4]}><boxGeometry args={[0.06, 0.18, 0.4]} /><meshStandardMaterial {...dark} /></mesh>
      ))}
      {lens(0.85, 0.9, 1.35, dark)}
      {lens(0.65, 1.2, 2.1, body)}
      {lens(0.5, 0.5, 2.9, dark)}
      {[1.8, 2.45].map((z) => (
        <mesh key={z} position={[0.5, 0, z]}><torusGeometry args={[0.67, 0.025, 8, 64]} /><meshStandardMaterial color="#444" metalness={1} roughness={0.2} /></mesh>
      ))}
    </>
  );
}

function Rig({ vf, onF, mob, low }: Props) {
  const g = useRef<THREE.Group>(null!);
  const glass = useRef<THREE.Mesh>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const key = useRef<THREE.PointLight>(null!);
  const last = useRef("");
  const rm = useMemo(() => matchMedia("(prefers-reduced-motion:reduce)").matches, []);
  const baseX = mob ? 0 : 2.6;
  const baseY = mob ? 1.6 : 0;

  useFrame(({ clock, pointer, camera }) => {
    const t = clock.elapsedTime;
    const mx = pointer.x * 0.5, my = -pointer.y * 0.5;
    const ty = vf ? mx * 0.35 : -0.6 + mx * 1.1;
    g.current.rotation.y += (ty - g.current.rotation.y) * 0.05;
    g.current.rotation.x += (my * 0.5 - g.current.rotation.x) * 0.05;
    g.current.position.x += ((vf ? 0 : baseX) - g.current.position.x) * 0.05;
    if (!rm) g.current.position.y = baseY + Math.sin(t * 1.2) * 0.12;
    const cam = camera as THREE.PerspectiveCamera;
    const fv = vf ? 22 : 38;
    if (Math.abs(cam.fov - fv) > 0.05) { cam.fov += (fv - cam.fov) * 0.06; cam.updateProjectionMatrix(); }
    const s = rm ? 0.85 : 0.72 + 0.28 * Math.sin(t * 0.9); // iris
    glass.current.scale.setScalar(s);
    ring.current.rotation.z = t * 0.5;
    const f = (2 / s).toFixed(1);
    if (last.current !== f) { last.current = f; onF(f); }
    key.current.position.set(3 + mx * 10, 2 - my * 8, 6);
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight ref={key} color="#ff2a1f" intensity={60} distance={30} />
      <pointLight color="#ffffff" intensity={40} distance={30} position={[-5, 3, -3]} />
      <group ref={g} position={[baseX, baseY, 0]} rotation={[0, -0.6, 0]} scale={mob ? 0.65 : 0.95}>
        {CAMERA_GLB ? <Suspense fallback={null}><Glb url={CAMERA_GLB} /></Suspense> : (
          <>
            <Body />
            <mesh ref={ring} position={[0.5, 0, 2.2]}>
              <torusGeometry args={[0.67, 0.05, 12, 64]} />
              <meshStandardMaterial color="#e10600" emissive="#aa0000" emissiveIntensity={0.8} metalness={0.3} roughness={0.4} />
            </mesh>
            <mesh ref={glass} position={[0.5, 0, 3.16]}>
              <circleGeometry args={[0.42, 48]} />
              <meshStandardMaterial color="#220000" emissive="#330000" metalness={1} roughness={0.05} />
            </mesh>
            <mesh position={[-1.2, 0.6, 0.96]}><sphereGeometry args={[0.09, 16, 16]} /><meshStandardMaterial color="#e10600" emissive="#ff0000" emissiveIntensity={1.5} /></mesh>
          </>
        )}
      </group>
      {!low && <ContactShadows position={[0, -1.9, 0]} opacity={0.5} blur={2.6} scale={14} far={4} />}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={4} position={[-4, 3, -3]} scale={[8, 2, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={3} position={[4, 0, 3]} scale={3} color="#ff2a1f" />
      </Environment>
      <Sparkles count={low ? 30 : mob ? 60 : 120} scale={[14, 8, 8]} size={2} speed={0.3} color="#ff3b2f" opacity={0.6} />
    </>
  );
}

export default function Hero3D(props: Props) {
  return (
    <Canvas dpr={[1, props.mob ? 1.5 : 2]} camera={{ position: [0, 0, 9], fov: 38 }} gl={{ antialias: !props.mob, alpha: true }}>
      <Rig {...props} />
    </Canvas>
  );
}
