import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Photo3DReliefProps {
  src: string;
  depthSrc?: string;
  alt: string;
  aspectClass?: string;
  reliefScale?: number;
  maxTilt?: number;
  className?: string;
  badgeText?: string;
  caption?: string;
}

/**
 * Renders a photograph as a true interactive 3D relief sculpture in Three.js WebGL
 * using a 140x140 subdivided mesh + grayscale depth displacement map + 3D gold bezel + floating particles.
 */
export const Photo3DRelief: React.FC<Photo3DReliefProps> = ({
  src,
  depthSrc,
  alt,
  aspectClass = 'aspect-square',
  reliefScale = 0.42,
  maxTilt = 0.34,
  className = '',
  badgeText = '3D DEPTH PHOTO · DRAG OR HOVER',
  caption,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isDisposed = false;
    setLoaded(false);

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.set(0, 0, 4.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio Lighting so 3D relief catches warm gold rim & clean specular highlights
    const ambient = new THREE.AmbientLight(0xffffff, 1.32);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff9ee, 1.35);
    keyLight.position.set(2.5, 3.2, 4.8);
    scene.add(keyLight);

    const goldRim = new THREE.PointLight(0xe7bd74, 2.4, 14);
    goldRim.position.set(2.9, -1.8, 2.8);
    scene.add(goldRim);

    const emeraldRim = new THREE.PointLight(0x34c26b, 2.2, 14);
    emeraldRim.position.set(-2.9, 1.9, 2.6);
    scene.add(emeraldRim);

    const frameGroup = new THREE.Group();
    scene.add(frameGroup);

    const loader = new THREE.TextureLoader();
    let meshRef: THREE.Mesh | null = null;
    let frameGoldRef: THREE.Mesh | null = null;
    let frameEmeraldRef: THREE.Mesh | null = null;
    let colorTexRef: THREE.Texture | null = null;
    let depthTexRef: THREE.Texture | null = null;
    const cornerPins: THREE.Mesh[] = [];
    const planeDims = { w: 2.55, h: 2.55 };

    const updateCameraFit = (w: number, h: number) => {
      const safeW = Math.max(w, 120);
      const safeH = Math.max(h, 120);
      camera.aspect = safeW / safeH;
      const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
      const fitH = (planeDims.h + 0.62) / (2 * tanHalf);
      const fitW = (planeDims.w + 0.62) / (2 * tanHalf * Math.max(0.45, camera.aspect));
      camera.position.z = Math.max(4.15, fitH, fitW);
      camera.updateProjectionMatrix();
      renderer.setSize(safeW, safeH);
    };

    const buildMeshWithTextures = (colorTex: THREE.Texture, depthTex: THREE.Texture | null) => {
      if (isDisposed) {
        colorTex.dispose();
        depthTex?.dispose();
        return;
      }

      colorTexRef = colorTex;
      depthTexRef = depthTex;
      colorTex.colorSpace = THREE.SRGBColorSpace;
      colorTex.minFilter = THREE.LinearFilter;
      colorTex.magFilter = THREE.LinearFilter;

      const img = colorTex.image as { width?: number; height?: number } | undefined;
      const imgAspect = img?.width && img?.height ? img.width / img.height : 1;
      const planeH = 2.55;
      const planeW = planeH * imgAspect;
      planeDims.w = planeW;
      planeDims.h = planeH;

      updateCameraFit(container.clientWidth || width, container.clientHeight || height);

      const geo = new THREE.PlaneGeometry(planeW, planeH, 128, 128);
      const dispSource = depthTex ?? colorTex;
      const mat = new THREE.MeshStandardMaterial({
        map: colorTex,
        displacementMap: dispSource,
        displacementScale: reliefScale,
        displacementBias: -reliefScale * 0.14,
        bumpMap: dispSource,
        bumpScale: 0.025,
        roughness: 0.38,
        metalness: 0.07,
      });

      const photoMesh = new THREE.Mesh(geo, mat);
      frameGroup.add(photoMesh);
      meshRef = photoMesh;

      // 3D Brushed-Gold Outer Bezel Frame
      const bezelGeo = new THREE.BoxGeometry(planeW + 0.16, planeH + 0.16, 0.08);
      const bezelMat = new THREE.MeshStandardMaterial({
        color: 0xe7bd74,
        roughness: 0.22,
        metalness: 0.86,
        emissive: 0x5c3e12,
        emissiveIntensity: 0.28,
      });
      const bezel = new THREE.Mesh(bezelGeo, bezelMat);
      bezel.position.z = -0.1;
      frameGroup.add(bezel);
      frameGoldRef = bezel;

      // 4 Sculpted Gold Corner Accents
      const pinGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.06, 16);
      pinGeo.rotateX(Math.PI / 2);
      const cx = planeW / 2 + 0.045;
      const cy = planeH / 2 + 0.045;
      for (const [px, py] of [
        [-cx, cy],
        [cx, cy],
        [-cx, -cy],
        [cx, -cy],
      ]) {
        const pin = new THREE.Mesh(pinGeo, bezelMat);
        pin.position.set(px, py, -0.05);
        frameGroup.add(pin);
        cornerPins.push(pin);
      }

      // 3D Emerald Inner Backing Plate
      const backGeo = new THREE.BoxGeometry(planeW + 0.06, planeH + 0.06, 0.1);
      const backMat = new THREE.MeshStandardMaterial({
        color: 0x16522e,
        roughness: 0.35,
        metalness: 0.35,
      });
      const back = new THREE.Mesh(backGeo, backMat);
      back.position.z = -0.075;
      frameGroup.add(back);
      frameEmeraldRef = back;

      setLoaded(true);
    };

    loader.load(src, (colorTex) => {
      if (isDisposed) {
        colorTex.dispose();
        return;
      }
      if (depthSrc) {
        loader.load(
          depthSrc,
          (dTex) => buildMeshWithTextures(colorTex, dTex),
          undefined,
          () => buildMeshWithTextures(colorTex, null)
        );
      } else {
        buildMeshWithTextures(colorTex, null);
      }
    });

    // Floating Golden Micro-Spores in front of the 3D Photo
    const pCount = 48;
    const pArr = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pArr[i * 3] = (Math.random() - 0.5) * 3.6;
      pArr[i * 3 + 1] = (Math.random() - 0.5) * 3.2;
      pArr[i * 3 + 2] = 0.28 + Math.random() * 0.7;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xe7bd74,
      size: 0.044,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    frameGroup.add(particles);

    // Interactive Pointer Hover & Drag Orbit
    let targetRx = 0;
    let targetRy = 0;
    let isDragging = false;
    let isHovering = false;
    let lastX = 0;
    let lastY = 0;
    let dragRy = 0;
    let dragRx = 0;

    const onPointerMove = (e: PointerEvent) => {
      isHovering = true;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (isDragging) {
        dragRy += (e.clientX - lastX) * 0.007;
        dragRx += (e.clientY - lastY) * 0.005;
        dragRy = Math.max(-0.55, Math.min(0.55, dragRy));
        dragRx = Math.max(-0.35, Math.min(0.35, dragRx));
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        targetRy = nx * maxTilt;
        targetRx = ny * (maxTilt * 0.65);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerLeave = () => {
      isHovering = false;
      if (!isDragging) {
        targetRx = 0;
        targetRy = 0;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('pointerup', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!container || isDisposed) return;
      updateCameraFit(container.clientWidth || 480, container.clientHeight || 480);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const idleY = Math.sin(t * 0.9) * 0.08;
      const idleX = Math.cos(t * 0.7) * 0.04;

      const finalY = (isDragging ? dragRy : targetRy + dragRy * 0.3) + idleY;
      const finalX = (isDragging ? dragRx : targetRx + dragRx * 0.3) + idleX;

      frameGroup.rotation.y += (finalY - frameGroup.rotation.y) * 0.09;
      frameGroup.rotation.x += (finalX - frameGroup.rotation.x) * 0.09;

      goldRim.intensity += ((isHovering || isDragging ? 3.2 : 2.4) - goldRim.intensity) * 0.08;

      const posAttr = pGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pCount; i++) {
        let py = posAttr.getY(i) + 0.003;
        if (py > 1.6) py = -1.6;
        posAttr.setY(i, py);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerup', onPointerUp);
      if (meshRef) {
        meshRef.geometry.dispose();
        (meshRef.material as THREE.Material).dispose();
      }
      if (frameGoldRef) {
        frameGoldRef.geometry.dispose();
        (frameGoldRef.material as THREE.Material).dispose();
      }
      if (frameEmeraldRef) {
        frameEmeraldRef.geometry.dispose();
        (frameEmeraldRef.material as THREE.Material).dispose();
      }
      if (cornerPins.length > 0) {
        cornerPins[0].geometry.dispose();
      }
      colorTexRef?.dispose();
      depthTexRef?.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
    };
  }, [src, depthSrc, reliefScale, maxTilt]);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-[#e7bd74]/40 bg-gradient-to-br from-[#0c2517]/80 to-[#05100a]/90 shadow-[0_25px_75px_rgba(0,0,0,0.65)] ${aspectClass} ${className}`}
    >
      {/* Pre-WebGL crisp fallback */}
      {!loaded && (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
      )}

      {/* Interactive 3D WebGL Depth-Relief Canvas */}
      <div
        ref={containerRef}
        className="relative z-10 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
        aria-label={alt}
      />

      {/* Top Badge */}
      <div className="pointer-events-none absolute top-3 left-3 z-20 rounded-full border border-[#e7bd74]/45 bg-[#06110b]/85 px-3 py-1 backdrop-blur-md">
        <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#e7bd74]">
          {badgeText}
        </span>
      </div>

      {/* Optional Bottom Caption */}
      {caption && (
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 rounded-2xl border border-[#e7bd74]/30 bg-[#06110b]/88 px-3.5 py-2 backdrop-blur-md">
          <p className="text-xs font-semibold text-white">{caption}</p>
        </div>
      )}
    </div>
  );
};
