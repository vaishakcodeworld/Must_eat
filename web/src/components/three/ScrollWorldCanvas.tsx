import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ScrollWorldCanvasProps {
  humidity?: number;
  stage?: 'compost' | 'mycelium' | 'pinning' | 'harvest';
}

function createButtonMushroomMesh(scale = 1, capColor = 0xfcfaf4): THREE.Group {
  const group = new THREE.Group();

  const capPoints: THREE.Vector2[] = [
    new THREE.Vector2(0.001, 0.56),
    new THREE.Vector2(0.22, 0.54),
    new THREE.Vector2(0.45, 0.45),
    new THREE.Vector2(0.62, 0.28),
    new THREE.Vector2(0.66, 0.12),
    new THREE.Vector2(0.6, 0.04),
    new THREE.Vector2(0.28, 0.05),
    new THREE.Vector2(0.22, 0.11),
  ];
  const capGeo = new THREE.LatheGeometry(capPoints, 28);
  const capMat = new THREE.MeshStandardMaterial({
    color: capColor,
    roughness: 0.24,
    metalness: 0.05,
  });
  const cap = new THREE.Mesh(capGeo, capMat);
  cap.position.y = 0.48;
  group.add(cap);

  const gillGeo = new THREE.RingGeometry(0.21, 0.58, 28);
  const gillMat = new THREE.MeshStandardMaterial({
    color: 0xd9cfc0,
    roughness: 0.72,
    side: THREE.DoubleSide,
  });
  const gills = new THREE.Mesh(gillGeo, gillMat);
  gills.rotation.x = Math.PI / 2;
  gills.position.y = 0.525;
  group.add(gills);

  const stalkPoints: THREE.Vector2[] = [
    new THREE.Vector2(0.24, 0),
    new THREE.Vector2(0.26, 0.14),
    new THREE.Vector2(0.22, 0.38),
    new THREE.Vector2(0.2, 0.58),
    new THREE.Vector2(0.001, 0.6),
  ];
  const stalkGeo = new THREE.LatheGeometry(stalkPoints, 20);
  const stalkMat = new THREE.MeshStandardMaterial({
    color: 0xf4efe3,
    roughness: 0.42,
    metalness: 0.03,
  });
  const stalk = new THREE.Mesh(stalkGeo, stalkMat);
  group.add(stalk);

  group.scale.setScalar(scale);
  return group;
}

interface PhotoSculptureOptions {
  src: string;
  depthSrc?: string;
  targetHeight: number;
  reliefScale: number;
  maskMode: 'soft-circle' | 'medallion' | 'vignette';
  isDisposed: () => boolean;
  onTrackDisposable: (item: { dispose: () => void }) => void;
  onRegisterFadeMaterial: (mat: THREE.MeshStandardMaterial) => void;
}

function createMaskTexture(
  mode: 'soft-circle' | 'medallion' | 'vignette',
  onTrackDisposable: (item: { dispose: () => void }) => void
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, size, size);

  if (mode === 'soft-circle') {
    const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.24, size / 2, size / 2, size * 0.49);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.68, '#f4f4f4');
    grad.addColorStop(0.9, '#444444');
    grad.addColorStop(1, '#000000');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  } else if (mode === 'medallion') {
    const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.44, size / 2, size / 2, size * 0.485);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.92, '#ffffff');
    grad.addColorStop(1, '#000000');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  } else {
    // Wide soft-feathered vignette for widescreen cleanroom corridor
    const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.34, size / 2, size / 2, size * 0.64);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.75, '#eaeaea');
    grad.addColorStop(1, '#000000');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  onTrackDisposable(tex);
  return tex;
}

/**
 * Builds a seamless 3D depth-displaced photograph sculpture inside the WebGL world
 * using a radial/vignette alpha mask (no boxy borders), depth displacement, and optional circular gold medallion ring.
 */
function createSeamless3DPhoto(
  loader: THREE.TextureLoader,
  options: PhotoSculptureOptions
): THREE.Group {
  const {
    src,
    depthSrc,
    targetHeight,
    reliefScale,
    maskMode,
    isDisposed,
    onTrackDisposable,
    onRegisterFadeMaterial,
  } = options;
  const group = new THREE.Group();

  const build = (colorTex: THREE.Texture, depthTex: THREE.Texture | null) => {
    if (isDisposed()) {
      colorTex.dispose();
      depthTex?.dispose();
      return;
    }

    onTrackDisposable(colorTex);
    if (depthTex) onTrackDisposable(depthTex);

    colorTex.colorSpace = THREE.SRGBColorSpace;
    colorTex.minFilter = THREE.LinearFilter;
    colorTex.magFilter = THREE.LinearFilter;

    const img = colorTex.image as { width?: number; height?: number } | undefined;
    const aspect = img?.width && img?.height ? img.width / img.height : 1;
    const planeH = targetHeight;
    const planeW = maskMode === 'medallion' ? targetHeight : planeH * aspect;

    // For portrait medallion, center-crop UVs cleanly inside a square plane
    if (maskMode === 'medallion' && aspect < 1) {
      colorTex.wrapS = THREE.ClampToEdgeWrapping;
      colorTex.wrapT = THREE.ClampToEdgeWrapping;
      colorTex.repeat.set(1, aspect);
      colorTex.offset.set(0, (1 - aspect) * 0.72);
      if (depthTex) {
        depthTex.repeat.set(1, aspect);
        depthTex.offset.set(0, (1 - aspect) * 0.72);
      }
    }

    const alphaMask = createMaskTexture(maskMode, onTrackDisposable);
    const geo = new THREE.PlaneGeometry(planeW, planeH, 128, 128);
    const dispSource = depthTex ?? colorTex;
    const mat = new THREE.MeshStandardMaterial({
      map: colorTex,
      alphaMap: alphaMask,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      displacementMap: dispSource,
      displacementScale: reliefScale,
      displacementBias: -reliefScale * 0.12,
      bumpMap: dispSource,
      bumpScale: 0.025,
      roughness: 0.34,
      metalness: 0.05,
    });
    onTrackDisposable(geo);
    onTrackDisposable(mat);
    onRegisterFadeMaterial(mat);

    const mesh = new THREE.Mesh(geo, mat);
    group.add(mesh);

    if (maskMode === 'medallion') {
      const radius = targetHeight * 0.485;
      const backGeo = new THREE.CircleGeometry(radius, 64);
      const backMat = new THREE.MeshStandardMaterial({
        color: 0x0b2416,
        roughness: 0.4,
        metalness: 0.3,
        transparent: true,
        opacity: 0.92,
      });
      onTrackDisposable(backGeo);
      onTrackDisposable(backMat);
      onRegisterFadeMaterial(backMat);
      const backDisc = new THREE.Mesh(backGeo, backMat);
      backDisc.position.z = -0.06;
      group.add(backDisc);

      const rimGeo = new THREE.TorusGeometry(radius + 0.04, 0.052, 20, 96);
      const rimMat = new THREE.MeshStandardMaterial({
        color: 0xe7bd74,
        roughness: 0.2,
        metalness: 0.88,
        emissive: 0x614212,
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 1,
      });
      onTrackDisposable(rimGeo);
      onTrackDisposable(rimMat);
      onRegisterFadeMaterial(rimMat);
      const rim = new THREE.Mesh(rimGeo, rimMat);
      rim.position.z = 0.02;
      group.add(rim);
    }
  };

  loader.load(src, (colorTex) => {
    if (isDisposed()) {
      colorTex.dispose();
      return;
    }
    if (depthSrc) {
      loader.load(
        depthSrc,
        (dTex) => build(colorTex, dTex),
        undefined,
        () => build(colorTex, null)
      );
    } else {
      build(colorTex, null);
    }
  });

  return group;
}

/**
 * Single persistent 3D WebGL world spanning all 6 chapters along the Z-axis (z = 0 to -82).
 * Scrubbing the page scroll smoothly flies the camera through every chapter without WebGL resets.
 */
export const ScrollWorldCanvas: React.FC<ScrollWorldCanvasProps> = ({
  humidity = 95,
  stage = 'harvest',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const telemetryRef = useRef({ humidity, stage });

  useEffect(() => {
    telemetryRef.current = { humidity, stage };
  }, [humidity, stage]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    const disposables: Array<{ dispose: () => void }> = [];
    const trackDisposable = (item: { dispose: () => void }) => {
      disposables.push(item);
    };

    const width = window.innerWidth;
    const height = window.innerHeight;
    const getResponsiveFov = (aspect: number) => (aspect < 0.72 ? 62 : aspect < 1.0 ? 54 : 45);
    const getResponsiveZOffset = (aspect: number) => (aspect < 0.72 ? 2.4 : aspect < 1.0 ? 1.2 : 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06110b, 0.042);

    const initialAspect = width / Math.max(1, height);
    let mobileZOffset = getResponsiveZOffset(initialAspect);

    const camera = new THREE.PerspectiveCamera(getResponsiveFov(initialAspect), initialAspect, 0.1, 70);
    camera.position.set(0, 0.9, 6.2 + mobileZOffset);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio & Bio-Agri Lighting
    const ambientLight = new THREE.AmbientLight(0xeefcf3, 1.15);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff9ee, 1.9);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    // Dynamic lights following camera so 3D photos & reliefs glow vividly as you scroll in
    const camEmeraldLight = new THREE.PointLight(0x34c26b, 5.2, 24);
    scene.add(camEmeraldLight);

    const camGoldLight = new THREE.PointLight(0xe7bd74, 4.4, 22);
    scene.add(camGoldLight);

    const camFillLight = new THREE.PointLight(0xfff8ec, 2.8, 22);
    scene.add(camFillLight);

    const textureLoader = new THREE.TextureLoader();
    const heroFadeMaterials: THREE.MeshStandardMaterial[] = [];
    const storyFadeMaterials: THREE.MeshStandardMaterial[] = [];
    const cleanroomFadeMaterials: THREE.MeshStandardMaterial[] = [];
    const soilFadeMaterials: THREE.MeshStandardMaterial[] = [];
    const mediaFadeMaterials: THREE.MeshStandardMaterial[] = [];

    // Continuous 3D Golden & Emerald Spore Tunnel Particles along Z = +8 to -90
    const particleCount = 1000;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 18;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i * 3 + 2] = 6 - Math.random() * 98;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe7bd74,
      size: 0.055,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // =========================================================================
    // CHAPTER 1 (Z = 0): HERO CIRCULAR GOLD PORTAL & SEAMLESS 3D MUSHROOM PHOTO
    // =========================================================================
    const heroGroup = new THREE.Group();
    heroGroup.position.set(0, 0.1, 0);
    scene.add(heroGroup);

    const goldArch = new THREE.Mesh(
      new THREE.TorusGeometry(2.2, 0.048, 24, 120),
      new THREE.MeshStandardMaterial({
        color: 0xe7bd74,
        roughness: 0.18,
        metalness: 0.88,
        emissive: 0x6b4b16,
        emissiveIntensity: 0.45,
      })
    );
    goldArch.position.y = 0.1;
    heroGroup.add(goldArch);

    const emeraldArch = new THREE.Mesh(
      new THREE.TorusGeometry(2.08, 0.028, 18, 120),
      new THREE.MeshStandardMaterial({
        color: 0x1e6b3b,
        emissive: 0x2ca85c,
        emissiveIntensity: 0.65,
      })
    );
    emeraldArch.position.y = 0.1;
    heroGroup.add(emeraldArch);

    // Seamless 3D Button Mushroom Sculpture inside the glowing Hero Portal
    const heroPhoto3D = createSeamless3DPhoto(textureLoader, {
      src: '/photos/mushroom-hero.webp',
      depthSrc: '/photos/mushroom-hero-depth.webp',
      targetHeight: 3.7,
      reliefScale: 0.54,
      maskMode: 'soft-circle',
      isDisposed: () => disposed,
      onTrackDisposable: trackDisposable,
      onRegisterFadeMaterial: (mat) => heroFadeMaterials.push(mat),
    });
    heroPhoto3D.position.set(0, 0.06, -0.18);
    heroGroup.add(heroPhoto3D);

    // =========================================================================
    // CHAPTER 2 (Z = -15.5): CEO 3D CIRCULAR MEDALLION & ORBITING MILESTONES
    // =========================================================================
    const storyGroup = new THREE.Group();
    storyGroup.position.set(0, 0.2, -15.5);
    scene.add(storyGroup);

    // Clean Circular 3D Gold-Rimmed Portrait Medallion (Mr. NM Nandish Kumar)
    const ceoPhoto3D = createSeamless3DPhoto(textureLoader, {
      src: '/photos/ceo-nandish.webp',
      depthSrc: '/photos/ceo-nandish-depth.webp',
      targetHeight: 3.2,
      reliefScale: 0.36,
      maskMode: 'medallion',
      isDisposed: () => disposed,
      onTrackDisposable: trackDisposable,
      onRegisterFadeMaterial: (mat) => storyFadeMaterials.push(mat),
    });
    ceoPhoto3D.position.set(0, 0.05, 0);
    storyGroup.add(ceoPhoto3D);

    const storyOrbs: THREE.Mesh[] = [];
    for (let i = 0; i < 7; i++) {
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 20, 20),
        new THREE.MeshStandardMaterial({
          color: i % 2 === 0 ? 0xe7bd74 : 0x45d67e,
          emissive: i % 2 === 0 ? 0x8a5d1c : 0x1d7840,
          emissiveIntensity: 0.72,
        })
      );
      storyOrbs.push(orb);
      storyGroup.add(orb);
    }

    // =========================================================================
    // CHAPTER 3 (Z = -33): CLEANROOM CORRIDOR 3D DEPTH-RELIEF FLY-THROUGH
    // =========================================================================
    const cleanroomGroup = new THREE.Group();
    cleanroomGroup.position.set(0, 0.15, -33);
    scene.add(cleanroomGroup);

    const cleanroomLight = new THREE.PointLight(0xeafff2, 3.2, 20);
    cleanroomLight.position.set(0, 1.5, 4.5);
    cleanroomGroup.add(cleanroomLight);

    const cleanroomPhoto3D = createSeamless3DPhoto(textureLoader, {
      src: '/photos/cleanroom-aisle.webp',
      depthSrc: '/photos/cleanroom-aisle-depth.webp',
      targetHeight: 4.55,
      reliefScale: 0.72,
      maskMode: 'vignette',
      isDisposed: () => disposed,
      onTrackDisposable: trackDisposable,
      onRegisterFadeMaterial: (mat) => cleanroomFadeMaterials.push(mat),
    });
    cleanroomPhoto3D.position.set(0, 0, 0);
    cleanroomGroup.add(cleanroomPhoto3D);

    // Subtle glowing misting ring framing the cleanroom entrance
    const cleanroomGlowRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.75, 0.025, 16, 110),
      new THREE.MeshStandardMaterial({
        color: 0x34c26b,
        emissive: 0x249c53,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.55,
      })
    );
    cleanroomGlowRing.position.set(0, 0, -0.35);
    cleanroomGroup.add(cleanroomGlowRing);

    // =========================================================================
    // CHAPTER 4 (Z = -52): SOILRAJA 3D CIRCULAR SUSTAINABILITY SCULPTURE
    // =========================================================================
    const soilGroup = new THREE.Group();
    soilGroup.position.set(0, 0.15, -52);
    scene.add(soilGroup);

    const soilPhoto3D = createSeamless3DPhoto(textureLoader, {
      src: '/photos/soilraja-loop.webp',
      depthSrc: '/photos/soilraja-loop-depth.webp',
      targetHeight: 3.95,
      reliefScale: 0.56,
      maskMode: 'soft-circle',
      isDisposed: () => disposed,
      onTrackDisposable: trackDisposable,
      onRegisterFadeMaterial: (mat) => soilFadeMaterials.push(mat),
    });
    soilPhoto3D.position.set(0, 0, 0);
    soilGroup.add(soilPhoto3D);

    // =========================================================================
    // CHAPTER 5 (Z = -68): BROADCAST SPOTLIGHT & MUSTEAT MEDALLION
    // =========================================================================
    const mediaGroup = new THREE.Group();
    mediaGroup.position.set(0, 0.1, -68);
    scene.add(mediaGroup);

    const mediaPhoto3D = createSeamless3DPhoto(textureLoader, {
      src: '/photos/musteat-medallion-3d.png',
      targetHeight: 3.45,
      reliefScale: 0.42,
      maskMode: 'soft-circle',
      isDisposed: () => disposed,
      onTrackDisposable: trackDisposable,
      onRegisterFadeMaterial: (mat) => mediaFadeMaterials.push(mat),
    });
    mediaPhoto3D.position.set(0, 0.15, 0);
    mediaGroup.add(mediaPhoto3D);

    const broadcastRings: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const r = new THREE.Mesh(
        new THREE.TorusGeometry(1.75 + i * 0.45, 0.022, 14, 90),
        new THREE.MeshStandardMaterial({
          color: i % 2 === 1 ? 0xe7bd74 : 0x45d67e,
          emissive: i % 2 === 1 ? 0x99691f : 0x1d8a49,
          emissiveIntensity: 0.65,
        })
      );
      r.rotation.x = Math.PI / 2.3;
      r.position.y = -1.15 + i * 0.15;
      mediaGroup.add(r);
      broadcastRings.push(r);
    }

    // =========================================================================
    // CHAPTER 6 (Z = -84): MYSURU ROYAL HARVEST FINALE
    // =========================================================================
    const contactGroup = new THREE.Group();
    contactGroup.position.set(0, 0.15, -84);
    scene.add(contactGroup);

    const finalePhoto3D = createSeamless3DPhoto(textureLoader, {
      src: '/photos/finale-mysuru.webp',
      depthSrc: '/photos/finale-mysuru-depth.webp',
      targetHeight: 4.25,
      reliefScale: 0.58,
      maskMode: 'soft-circle',
      isDisposed: () => disposed,
      onTrackDisposable: trackDisposable,
      onRegisterFadeMaterial: () => {},
    });
    finalePhoto3D.position.set(0, 0.05, 0);
    contactGroup.add(finalePhoto3D);

    const finaleGoldHalo = new THREE.Mesh(
      new THREE.TorusGeometry(2.45, 0.036, 18, 110),
      new THREE.MeshStandardMaterial({
        color: 0xe7bd74,
        roughness: 0.2,
        metalness: 0.88,
        emissive: 0x9e6c1c,
        emissiveIntensity: 0.6,
      })
    );
    finaleGoldHalo.position.set(0, 0.05, -0.2);
    contactGroup.add(finaleGoldHalo);

    // =========================================================================
    // SCROLL + POINTER TRACKING
    // =========================================================================
    let targetProgress = 0;
    let smoothProgress = 0;
    let pointerX = 0;
    let pointerY = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    updateScrollTarget();

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.fov = getResponsiveFov(aspect);
      mobileZOffset = getResponsiveZOffset(aspect);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
      updateScrollTarget();
    };

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // Fast, frame-rate independent scroll damping for snappy 3D scroll control
      const damp = 1 - Math.exp(-12 * dt);
      const scrollDelta = targetProgress - smoothProgress;
      smoothProgress += scrollDelta * damp;

      // Map scrollProgress (0 -> 1) seamlessly along the 3D Z corridor (+6.2 -> -77.6)
      const camZ = 6.2 + mobileZOffset - smoothProgress * 83.8;
      const camX = Math.sin(smoothProgress * Math.PI * 4) * 0.28 + pointerX * 0.35;
      const camY = 0.75 - Math.sin(smoothProgress * Math.PI * 3) * 0.2 - pointerY * 0.2;

      camera.position.set(camX, camY, camZ);
      camera.lookAt(pointerX * 0.18, 0.12 - pointerY * 0.1, camZ - 7.5);

      camEmeraldLight.position.set(camX - 3.5, camY + 1.8, camZ - 4.0);
      camGoldLight.position.set(camX + 3.5, camY + 0.8, camZ - 3.0);
      camFillLight.position.set(camX, camY + 0.4, camZ - 1.5);

      // Smooth fade-through as the camera passes each 3D photo
      const heroDist = camZ - 0;
      const heroAlpha = heroDist <= 0.6 ? 0 : Math.min(1, (heroDist - 0.6) / 2.0);
      heroFadeMaterials.forEach((m) => {
        m.opacity = heroAlpha;
      });

      const storyDist = camZ - -15.5;
      const storyAlpha = storyDist <= 0.7 ? 0 : Math.min(1, (storyDist - 0.7) / 2.2);
      storyFadeMaterials.forEach((m) => {
        m.opacity = storyAlpha;
      });

      const cleanDist = camZ - -33;
      const cleanAlpha = cleanDist <= 0.7 ? 0 : Math.min(1, (cleanDist - 0.7) / 2.2);
      cleanroomFadeMaterials.forEach((m) => {
        m.opacity = cleanAlpha;
      });

      const soilDist = camZ - -52;
      const soilAlpha = soilDist <= 0.7 ? 0 : Math.min(1, (soilDist - 0.7) / 2.2);
      soilFadeMaterials.forEach((m) => {
        m.opacity = soilAlpha;
      });

      const mediaDist = camZ - -68;
      const mediaAlpha = mediaDist <= 0.7 ? 0 : Math.min(1, (mediaDist - 0.7) / 2.2);
      mediaFadeMaterials.forEach((m) => {
        m.opacity = mediaAlpha;
      });

      const { humidity: liveHumidity, stage: liveStage } = telemetryRef.current;
      particleMat.opacity = 0.45 + ((liveHumidity - 65) / 30) * 0.42;

      // Scroll-driven 3D parallax rotation, depth scale & gentle breathing per chapter
      const scrollTilt = THREE.MathUtils.clamp(scrollDelta * 3.5, -0.25, 0.25);

      heroGroup.rotation.y = Math.sin(t * 0.45 + smoothProgress * 5) * 0.14 + pointerX * 0.14;
      heroPhoto3D.rotation.x = scrollTilt * 0.45;
      heroPhoto3D.scale.setScalar(1 + Math.min(0.14, Math.max(0, (6.2 - heroDist) * 0.02)));

      storyGroup.rotation.y = Math.sin(t * 0.42 + smoothProgress * 6) * 0.16 + pointerX * 0.14;
      ceoPhoto3D.rotation.x = scrollTilt * 0.45;
      storyOrbs.forEach((orb, idx) => {
        const angle = t * 0.55 + smoothProgress * 12 + (idx / 7) * Math.PI * 2;
        orb.position.set(Math.cos(angle) * 2.25, Math.sin(angle) * 2.25, Math.sin(t + idx) * 0.22);
      });

      // Cleanroom 3D scroll zoom, subtle tilt & live stage tint
      const stageZoom =
        liveStage === 'compost'
          ? 0.96
          : liveStage === 'mycelium'
            ? 1.0
            : liveStage === 'pinning'
              ? 1.04
              : 1.08;
      cleanroomGroup.rotation.y = Math.sin(smoothProgress * Math.PI * 6) * 0.1 + pointerX * 0.12;
      cleanroomPhoto3D.rotation.x = scrollTilt * 0.35;
      cleanroomPhoto3D.scale.setScalar(
        stageZoom + Math.max(0, (1 - Math.abs(cleanDist - 5) / 9) * 0.08)
      );
      cleanroomGlowRing.rotation.z = t * 0.3 + smoothProgress * 6;

      // SoilRaja scroll-controlled 3D depth rotation & scale pulse
      soilGroup.rotation.y = Math.sin(t * 0.38 + smoothProgress * 8) * 0.18 + pointerX * 0.14;
      soilPhoto3D.rotation.x = scrollTilt * 0.45;
      soilPhoto3D.scale.setScalar(1 + Math.max(0, (1 - Math.abs(soilDist - 6) / 10) * 0.1));

      // Media spotlight 3D scroll choreography
      mediaGroup.rotation.y = Math.sin(t * 0.4 + smoothProgress * 7) * 0.15 + pointerX * 0.12;
      mediaPhoto3D.rotation.x = scrollTilt * 0.4;
      broadcastRings.forEach((r, idx) => {
        const pulse = 1 + Math.sin(t * 1.8 + idx + smoothProgress * 8) * 0.05;
        r.scale.set(pulse, pulse, 1);
      });

      // Finale Mysuru Harvest 3D scroll zoom & golden halo
      const finaleDist = Math.abs(camZ - -84);
      contactGroup.rotation.y = Math.sin(t * 0.42 + smoothProgress * 6) * 0.16 + pointerX * 0.15;
      finalePhoto3D.rotation.x = scrollTilt * 0.4;
      finalePhoto3D.position.y = 0.05 + Math.sin(t * 1.2) * 0.06;
      finalePhoto3D.scale.setScalar(1 + Math.max(0, (1 - finaleDist / 12) * 0.12));
      finaleGoldHalo.rotation.z = t * 0.25 + smoothProgress * 5;

      // Particle gentle drift
      const pAttr = particleGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let py = pAttr.getY(i) + 0.004;
        if (py > 5) py = -5;
        pAttr.setY(i, py);
      }
      pAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
};
