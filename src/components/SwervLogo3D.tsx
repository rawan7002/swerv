import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw } from 'lucide-react';

interface SwervLogo3DProps {
  className?: string;
}

function buildCoplanarGeometry(
  points: [number, number][],
  depth: number,
  bevelSize = 0.028,
  bevelThickness = 0.038,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  points.forEach(([x, y], i) => {
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness,
    bevelSize,
    bevelSegments: 5,
    curveSegments: 12,
  });
  // Center strictly along Z so both interlocking pieces share the exact same front/back planes
  geo.translate(0, 0, -depth / 2);
  return geo;
}

function buildHexRingGeometry(
  outerR: number,
  innerR: number,
  depth: number,
): THREE.ExtrudeGeometry {
  const outer = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i + Math.PI / 2;
    const x = Math.cos(angle) * outerR;
    const y = Math.sin(angle) * outerR;
    if (i === 0) outer.moveTo(x, y);
    else outer.lineTo(x, y);
  }
  outer.closePath();

  const hole = new THREE.Path();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i + Math.PI / 2;
    const x = Math.cos(angle) * innerR;
    const y = Math.sin(angle) * innerR;
    if (i === 0) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  hole.closePath();
  outer.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

/** High-contrast monochrome studio reflection map for machined metal bevels */
function createShowroomEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#050507');

  const topGeo = new THREE.PlaneGeometry(12, 3);
  const sideGeo = new THREE.PlaneGeometry(3, 10);
  const bottomGeo = new THREE.PlaneGeometry(10, 2.5);

  const brightMat = new THREE.MeshBasicMaterial({
    color: '#FFFFFF',
    side: THREE.DoubleSide,
  });
  const softMat = new THREE.MeshBasicMaterial({
    color: '#A5A5B4',
    side: THREE.DoubleSide,
  });

  const topPanel = new THREE.Mesh(topGeo, brightMat);
  topPanel.position.set(0, 6.5, 1.5);
  topPanel.rotation.x = Math.PI / 2;
  envScene.add(topPanel);

  const leftPanel = new THREE.Mesh(sideGeo, brightMat);
  leftPanel.position.set(-7, 1, 2);
  leftPanel.rotation.y = Math.PI / 2.4;
  envScene.add(leftPanel);

  const rightPanel = new THREE.Mesh(sideGeo, softMat);
  rightPanel.position.set(7, -0.5, 2.5);
  rightPanel.rotation.y = -Math.PI / 2.4;
  envScene.add(rightPanel);

  const bottomPanel = new THREE.Mesh(bottomGeo, softMat);
  bottomPanel.position.set(0, -6.5, 2);
  bottomPanel.rotation.x = -Math.PI / 2;
  envScene.add(bottomPanel);

  const renderTarget = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  topGeo.dispose();
  sideGeo.dispose();
  bottomGeo.dispose();
  brightMat.dispose();
  softMat.dispose();

  return renderTarget.texture;
}

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function SwervLogo3D({ className = '' }: SwervLogo3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const replayTriggerRef = useRef<(() => void) | null>(null);
  const spinBurstRef = useRef<(() => void) | null>(null);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    const targetCameraZ = 8.4;
    camera.position.set(0, 0, prefersReducedMotion ? targetCameraZ : 11.8);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    const envTexture = createShowroomEnvMap(renderer);
    scene.environment = envTexture;

    // Monochromatic showroom studio lights
    const ambient = new THREE.AmbientLight('#DCDFE8', 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.4);
    keyLight.position.set(4, 5.5, 6);
    scene.add(keyLight);

    const sweepLight = new THREE.PointLight('#FFFFFF', 24, 16, 1.5);
    sweepLight.position.set(-4.5, 2.2, 4.2);
    scene.add(sweepLight);

    const rimLight = new THREE.DirectionalLight('#B8C0D0', 1.5);
    rimLight.position.set(-4.5, -3.5, -4);
    scene.add(rimLight);

    // Master rig shifted slightly up (+Y) to keep clean breathing room above the SWERV wordmark
    const rootGroup = new THREE.Group();
    rootGroup.position.y = 0.34;
    scene.add(rootGroup);

    const emblemGroup = new THREE.Group();
    rootGroup.add(emblemGroup);

    const metalMaterial = new THREE.MeshPhysicalMaterial({
      color: '#F5F6F8',
      metalness: 0.44,
      roughness: 0.19,
      clearcoat: 0.88,
      clearcoatRoughness: 0.11,
      envMapIntensity: 1.4,
    });

    const hexLedMaterial = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      emissive: '#FFFFFF',
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.2,
      transparent: true,
      opacity: 0.5,
    });

    const outerGhostHexMaterial = new THREE.MeshBasicMaterial({
      color: '#FFFFFF',
      transparent: true,
      opacity: 0.13,
    });

    /**
     * Exact monolithic coplanar SWERV Hexagonal "S" Monogram traced from logo-swerv.png:
     * Outer pointy-top hexagon: half-width = 1.26, half-height = 1.46, bold stroke = 0.42.
     * Both pieces sit flush on z = 0 with zero overlapping geometry (clean front & back faces).
     */
    const outerCGeo = buildCoplanarGeometry(
      [
        [1.14, 0.8],
        [0.0, 1.46],
        [-1.26, 0.73],
        [-1.26, -0.73],
        [0.0, -1.46],
        [0.14, -1.38],
        [0.14, -0.89],
        [-0.84, -0.49],
        [-0.84, 0.49],
        [0.0, 0.97],
        [0.72, 0.55],
      ],
      0.34,
    );
    const outerCMesh = new THREE.Mesh(outerCGeo, metalMaterial);
    emblemGroup.add(outerCMesh);

    // Unified monolithic inner diagonal S-ribbon flowing seamlessly into the right wall & lower-right hook
    const innerSHookGeo = buildCoplanarGeometry(
      [
        [-0.68, 0.48],
        [0.84, -0.4],
        [0.84, -0.02],
        [1.26, 0.22],
        [1.26, -0.73],
        [0.36, -1.25],
        [0.36, -0.44],
        [0.14, -0.56],
        [-0.68, -0.08],
      ],
      0.34,
    );
    const innerSHookMesh = new THREE.Mesh(innerSHookGeo, metalMaterial);
    emblemGroup.add(innerSHookMesh);

    // Dual hexagonal LED ceiling rings scaled to sit cleanly inside viewport
    const backHexGeo = buildHexRingGeometry(1.92, 1.87, 0.025);
    const backHexMesh = new THREE.Mesh(backHexGeo, hexLedMaterial);
    backHexMesh.position.z = -0.52;
    rootGroup.add(backHexMesh);

    const outerHaloGeo = buildHexRingGeometry(2.24, 2.215, 0.015);
    const outerHaloMesh = new THREE.Mesh(outerHaloGeo, outerGhostHexMaterial);
    outerHaloMesh.position.z = -0.88;
    rootGroup.add(outerHaloMesh);

    // Subtle showroom ambient specks
    const particleCount = 30;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + (i % 3) * 0.45;
      const radius = 1.9 + (i % 4) * 0.32;
      particlePositions[i * 3] = Math.cos(angle) * radius;
      particlePositions[i * 3 + 1] = Math.sin(angle) * radius * 0.85;
      particlePositions[i * 3 + 2] = -1.1 + (i % 4) * 0.45;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: '#FFFFFF',
      size: 0.026,
      transparent: true,
      opacity: 0.32,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    // Animation & Interaction state
    let introStart = performance.now();
    const introDuration = prefersReducedMotion ? 1 : 1700;
    let introNotified = false;

    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;

    let isDragging = false;
    let lastClientX = 0;
    let lastClientY = 0;
    let dragDistance = 0;
    let spinVelocityY = 0;
    let extraRotY = 0;
    let extraRotX = 0;

    const triggerReplay = () => {
      introStart = performance.now();
      introNotified = false;
      extraRotY = 0;
      extraRotX = 0;
      spinVelocityY = 0;
      setIntroDone(false);
    };

    const triggerSpinBurst = () => {
      spinVelocityY += 0.24;
    };

    replayTriggerRef.current = triggerReplay;
    spinBurstRef.current = triggerSpinBurst;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDistance = 0;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerTargetX = Math.max(-1, Math.min(1, nx));
      pointerTargetY = Math.max(-1, Math.min(1, ny));

      if (isDragging) {
        const dx = e.clientX - lastClientX;
        const dy = e.clientY - lastClientY;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        extraRotY += dx * 0.011;
        extraRotX = Math.max(-0.55, Math.min(0.55, extraRotX + dy * 0.008));
        spinVelocityY = dx * 0.003;
        lastClientX = e.clientX;
        lastClientY = e.clientY;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && dragDistance < 8 && !prefersReducedMotion) {
        triggerSpinBurst();
      }
      isDragging = false;
      container.releasePointerCapture?.(e.pointerId);
    };

    const onPointerLeave = () => {
      if (!isDragging) {
        pointerTargetX = 0;
        pointerTargetY = 0;
      }
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);
    container.addEventListener('pointerleave', onPointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, Math.floor(entry.contentRect.width));
      const h = Math.max(1, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);

      const elapsedIntro = Math.min(1, (now - introStart) / introDuration);
      const introEase = easeOutExpo(elapsedIntro);

      if (elapsedIntro >= 0.72 && !introNotified) {
        introNotified = true;
        setIntroDone(true);
      }

      const time = now * 0.001;

      pointerX += (pointerTargetX - pointerX) * 0.07;
      pointerY += (pointerTargetY - pointerY) * 0.07;

      if (!isDragging) {
        extraRotY += spinVelocityY;
        spinVelocityY *= 0.94;
        extraRotX *= 0.96;
      }

      if (prefersReducedMotion) {
        camera.position.z = targetCameraZ;
        emblemGroup.rotation.set(0.1, -0.22, 0);
        outerCMesh.position.z = 0;
        innerSHookMesh.position.z = 0;
        backHexMesh.scale.setScalar(1);
        outerHaloMesh.scale.setScalar(1);
      } else {
        // 1. Camera dolly-in on intro
        camera.position.z = 11.8 - (11.8 - targetCameraZ) * introEase;

        // 2. Coplanar lock-in assembly (pieces converge cleanly to z = 0 with zero permanent offset)
        const split = (1 - introEase) * 1.1;
        outerCMesh.position.z = -split * 0.55;
        innerSHookMesh.position.z = split * 0.55;

        // 3. Intro spin into smooth continuous float + interactive rotation
        const introSpinY = (1 - introEase) * -Math.PI * 1.15;
        const introPitchX = (1 - introEase) * 0.38;
        const idleY = Math.sin(time * 0.75) * 0.22;
        const idleX = Math.cos(time * 0.55) * 0.07;
        const floatY = Math.sin(time * 1.35) * 0.065;

        emblemGroup.position.y = floatY - (1 - introEase) * 0.35;
        emblemGroup.rotation.y = introSpinY + idleY + pointerX * 0.42 + extraRotY;
        emblemGroup.rotation.x = introPitchX + idleX - pointerY * 0.28 + extraRotX;

        // 4. Hexagonal LED ceiling frame expansion & subtle counter-drift
        const ringScale = 0.65 + 0.35 * introEase;
        backHexMesh.scale.setScalar(ringScale);
        backHexMesh.rotation.z = time * 0.055 + pointerX * 0.07;
        hexLedMaterial.opacity = (0.34 + 0.14 * Math.sin(time * 1.8)) * introEase;

        outerHaloMesh.scale.setScalar(0.55 + 0.45 * introEase);
        outerHaloMesh.rotation.z = -time * 0.035;
        outerGhostHexMaterial.opacity = 0.13 * introEase;

        // 5. Studio light glint sweeping across metallic bevels
        sweepLight.position.x = Math.sin(time * 0.9) * 4.8;
        sweepLight.position.y = Math.cos(time * 0.65) * 2.6 + 1.0;

        particles.rotation.z = time * 0.025;
      }

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);

      outerCGeo.dispose();
      innerSHookGeo.dispose();
      backHexGeo.dispose();
      outerHaloGeo.dispose();
      particleGeo.dispose();

      metalMaterial.dispose();
      hexLedMaterial.dispose();
      outerGhostHexMaterial.dispose();
      particleMat.dispose();
      envTexture.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className={`relative select-none ${className}`}>
      {/* Subtle monochrome LED ambient behind the 3D metal emblem */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.11)_0%,rgba(255,255,255,0.03)_38%,rgba(0,0,0,0)_72%)]"
        aria-hidden="true"
      />

      {/* Interactive WebGL Canvas Mount */}
      <div
        ref={mountRef}
        role="img"
        aria-label="Logo 3D interativa da SWERV — clique ou arraste para girar"
        className="relative h-full w-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Crisp wordmark + interactive showroom controls at bottom of 3D stage */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center transition-all duration-700 ${
          introDone ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        <span
          className="text-base font-extrabold tracking-[0.42em] text-white/95 sm:text-lg"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          SWERV
        </span>
        <span className="mt-1 text-[11px] text-[#7E7E8A]">
          Arraste ou toque para girar
        </span>
      </div>

      <button
        type="button"
        onClick={() => replayTriggerRef.current?.()}
        aria-label="Rever animação 3D da logo"
        title="Rever animação"
        className="absolute top-3 right-3 inline-flex h-8 items-center gap-1.5 rounded-full border border-[#282832] bg-black/75 px-3 text-[11px] font-medium text-[#B8B8C4] backdrop-blur-sm transition-colors hover:border-white/50 hover:text-white"
      >
        <RotateCw className="h-3 w-3" />
        <span>Rever</span>
      </button>
    </div>
  );
}
