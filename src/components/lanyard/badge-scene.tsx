// Carregado só no cliente via next/dynamic (ver lanyard.tsx).
import * as THREE from "three";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, extend, useFrame, type ThreeElement } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import {
  BADGE_H,
  BADGE_W,
  drawBack,
  drawFront,
  drawStrap,
  loadBadgeAssets,
  type BadgeText,
} from "./badge-art";

extend({ MeshLineGeometry, MeshLineMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: ThreeElement<typeof MeshLineGeometry>;
    meshLineMaterial: Omit<ThreeElement<typeof MeshLineMaterial>, "args"> & {
      args?: ConstructorParameters<typeof MeshLineMaterial>;
    };
  }
}

type Textures = { front: THREE.Texture; back: THREE.Texture; strap: THREE.Texture };

const CARD_W = 1.6;
const CARD_H = CARD_W * (BADGE_H / BADGE_W);
const ANCHOR_Y = CARD_H / 2 + 0.08;

function canvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function useBadgeTextures({ role, location, t }: BadgeText, onReady?: () => void) {
  const [textures, setTextures] = useState<Textures | null>(null);

  useEffect(() => {
    let alive = true;
    let made: Textures | null = null;
    const text = { role, location, t };
    loadBadgeAssets().then((assets) => {
      if (!alive) return;
      const strap = canvasTexture(1024, 96, (ctx) => drawStrap(ctx, assets, 1024, 96));
      strap.wrapS = strap.wrapT = THREE.RepeatWrapping;
      made = {
        front: canvasTexture(BADGE_W, BADGE_H, (ctx) => drawFront(ctx, assets, text)),
        back: canvasTexture(BADGE_W, BADGE_H, (ctx) => drawBack(ctx, assets, text)),
        strap,
      };
      setTextures(made);
      onReady?.();
    });
    return () => {
      alive = false;
      if (made) Object.values(made).forEach((t) => t.dispose());
    };
  }, [role, location, t, onReady]);

  return textures;
}

type Body = RefObject<RapierRigidBody>;

function Band({ textures, flipped }: { textures: Textures; flipped: boolean }) {
  const band = useRef<THREE.Mesh<MeshLineGeometry, MeshLineMaterial>>(null);
  const inner = useRef<THREE.Group>(null);
  const fixed = useRef<RapierRigidBody>(null) as Body;
  const j1 = useRef<RapierRigidBody>(null) as Body;
  const j2 = useRef<RapierRigidBody>(null) as Body;
  const j3 = useRef<RapierRigidBody>(null) as Body;
  const card = useRef<RapierRigidBody>(null) as Body;

  const [dragged, setDragged] = useState<THREE.Vector3 | null>(null);
  const [hovered, setHovered] = useState(false);

  const tmpRef = useRef({
      vec: new THREE.Vector3(),
      dir: new THREE.Vector3(),
      ang: new THREE.Vector3(),
      rot: new THREE.Vector3(),
      lastPointer: new THREE.Vector2(),
      lerped: [new THREE.Vector3(), new THREE.Vector3()],
      ready: false,
  });
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()],
        false,
        "chordal",
      ),
    [],
  );

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, ANCHOR_Y, 0]]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = dragged ? "grabbing" : "grab";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered, dragged]);

  // Pequeno empurrão ao girar, para o crachá balançar com o movimento.
  const firstFlip = useRef(true);
  useEffect(() => {
    if (firstFlip.current) {
      firstFlip.current = false;
      return;
    }
    card.current?.wakeUp();
    card.current?.applyTorqueImpulse({ x: 0, y: flipped ? 0.06 : -0.06, z: 0 }, true);
    card.current?.applyImpulse({ x: flipped ? 0.4 : -0.4, y: 0, z: 0 }, true);
  }, [flipped, card]);

  useFrame((state, delta) => {
    const tmp = tmpRef.current;
    const { vec, dir, ang, rot, lastPointer, lerped } = tmp;
    if (!fixed.current || !j1.current || !j2.current || !j3.current || !card.current) return;

    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    } else if (hovered) {
      // Passar o mouse empurra o crachá na direção do movimento.
      const dx = state.pointer.x - lastPointer.x;
      if (Math.abs(dx) > 0.002) {
        card.current.wakeUp();
        card.current.applyImpulse({ x: dx * 3, y: 0, z: Math.abs(dx) * -1 }, true);
      }
    }
    lastPointer.copy(state.pointer);

    // Suaviza as juntas do meio para o cordão não tremer.
    if (!tmp.ready) {
      lerped[0].copy(j1.current.translation());
      lerped[1].copy(j2.current.translation());
      tmp.ready = true;
    }
    [j1, j2].forEach((ref, i) => {
      const t = ref.current!.translation();
      const dist = Math.max(0.1, Math.min(1, lerped[i].distanceTo(t)));
      lerped[i].lerp(t, Math.min(1, delta * (10 + dist * 40)));
    });

    curve.points[0].copy(j3.current.translation());
    curve.points[1].copy(lerped[1]);
    curve.points[2].copy(lerped[0]);
    curve.points[3].copy(fixed.current.translation());
    band.current?.geometry.setPoints(curve.getPoints(32));

    // Mantém o crachá de frente para a câmera.
    ang.copy(card.current.angvel());
    const q = card.current.rotation();
    rot.set(q.x, q.y, q.z);
    card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);

    if (inner.current) {
      inner.current.rotation.y = THREE.MathUtils.damp(
        inner.current.rotation.y,
        flipped ? Math.PI : 0,
        5,
        delta,
      );
    }
  });

  const segment = {
    type: "dynamic" as const,
    canSleep: true,
    colliders: false as const,
    angularDamping: 2,
    linearDamping: 2,
  };

  return (
    <>
      <group position={[0, 4.2, 0]}>
        <RigidBody ref={fixed} {...segment} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segment}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segment}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segment}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[2, 0, 0]}
          ref={card}
          {...segment}
          type={dragged ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.02]} />
          <group
            ref={inner}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerUp={(e) => {
              (e.target as Element).releasePointerCapture?.(e.pointerId);
              setDragged(null);
            }}
            onPointerDown={(e) => {
              (e.target as Element).setPointerCapture?.(e.pointerId);
              setDragged(
                new THREE.Vector3().copy(e.point).sub(tmpRef.current.vec.copy(card.current!.translation())),
              );
            }}
          >
            <RoundedBox args={[CARD_W, CARD_H, 0.03]} radius={0.06} smoothness={4}>
              <meshPhysicalMaterial color="#07090e" roughness={0.5} clearcoat={1} clearcoatRoughness={0.2} />
            </RoundedBox>
            <mesh position={[0, 0, 0.0155]}>
              <planeGeometry args={[CARD_W, CARD_H]} />
              <meshPhysicalMaterial
                map={textures.front}
                transparent
                roughness={0.35}
                clearcoat={1}
                clearcoatRoughness={0.15}
              />
            </mesh>
            <mesh position={[0, 0, -0.0155]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[CARD_W, CARD_H]} />
              <meshPhysicalMaterial
                map={textures.back}
                transparent
                roughness={0.35}
                clearcoat={1}
                clearcoatRoughness={0.15}
              />
            </mesh>
            {/* Clipe metálico */}
            <mesh position={[0, ANCHOR_Y - 0.06, 0]}>
              <boxGeometry args={[0.26, 0.14, 0.06]} />
              <meshStandardMaterial color="#9aa4b2" metalness={1} roughness={0.2} />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={new THREE.Vector2(1000, 1000)}
          useMap={1}
          map={textures.strap}
          repeat={new THREE.Vector2(-2, 1)}
          lineWidth={1.4}
        />
      </mesh>
    </>
  );
}

type SceneProps = { flipped: boolean; text: BadgeText; onReady?: () => void };

function Scene({ flipped, text, onReady }: SceneProps) {
  const textures = useBadgeTextures(text, onReady);
  return (
    <>
      <ambientLight intensity={1.1} />
      <Physics gravity={[0, -40, 0]} timeStep={1 / 60} interpolate>
        {textures ? <Band textures={textures} flipped={flipped} /> : null}
      </Physics>
      <Environment resolution={256}>
        <color attach="background" args={["#07090e"]} />
        <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="#22e5ff" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={8} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
      </Environment>
    </>
  );
}

export default function BadgeScene({ flipped, text, onReady }: SceneProps) {
  return (
    <Canvas
      flat
      camera={{ position: [0, 0, 11.5], fov: 25 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      style={{ touchAction: "pan-y" }}
    >
      <Scene flipped={flipped} text={text} onReady={onReady} />
    </Canvas>
  );
}
