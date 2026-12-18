import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type SceneMode =
  | 'hero'
  | 'medallion'
  | 'growroom'
  | 'circular'
  | 'broadcast'
  | 'location';

export type CultivationStage = 'compost' | 'mycelium' | 'pinning' | 'harvest';

interface MushroomSceneCanvasProps {
  mode: SceneMode;
  className?: string;
  humidity?: number;
  temperature?: number;
  stage?: CultivationStage;
  interactive?: boolean;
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
  const capGeo = new THREE.LatheGeometry(capPoints, 32);
  const capMat = new THREE.MeshStandardMaterial({
    color: capColor,
    roughness: 0.24,
    metalness: 0.05,
  });
  const cap = new THREE.Mesh(capGeo, capMat);
  cap.position.y = 0.48;
  group.add(cap);

  const gillGeo = new THREE.RingGeometry(0.21, 0.58, 32);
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
  const stalkGeo = new THREE.LatheGeometry(stalkPoints, 24);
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

export const MushroomSceneCanvas: React.FC<MushroomSceneCanvasProps> = ({
  mode,
  className = '',
  humidity = 95,
  temperature = 17,
  stage = 'harvest',
  interactive = true,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ humidity, temperature, stage });

  useEffect(() => {
    stateRef.current = { humidity, temperature, stage };
  }, [humidity, temperature, stage]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.65, 6.3);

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

    const ambientLight = new THREE.AmbientLight(0xdff7e8, 0.82);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff9ee, 2.25);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const emeraldRim = new THREE.PointLight(0x34c26b, 4.8, 18);
    emeraldRim.position.set(-4, 2.5, -2.5);
    scene.add(emeraldRim);

    const goldLight = new THREE.PointLight(0xe7bd74, 3.4, 15);
    goldLight.position.set(3.8, 1.2, 3.2);
    scene.add(goldLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Floating Gold & Emerald Spore/Mist Particles
    const particleCount = mode === 'growroom' ? 560 : 360;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 11;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      particleSpeeds[i] = 0.25 + Math.random() * 0.8;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: mode === 'growroom' ? 0xd8f5e6 : 0xe7bd74,
      size: mode === 'growroom' ? 0.065 : 0.048,
      transparent: true,
      opacity: mode === 'growroom' ? 0.65 : 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const animatedRefs: {
      mushrooms?: THREE.Group[];
      ringGroup?: THREE.Group;
      orbitNodes?: THREE.Mesh[];
      waveMesh?: THREE.Mesh;
      pinBeacon?: THREE.Group;
      myceliumMat?: THREE.MeshStandardMaterial;
      goldRing?: THREE.Mesh;
      emeraldRing?: THREE.Mesh;
      spheres?: THREE.Mesh[];
    } = {};

    if (mode === 'hero') {
      camera.position.set(0, 1.35, 6.2);

      // Emerald & Gold Circular Portal Arch (matching video frame 00:04)
      const goldArch = new THREE.Mesh(
        new THREE.TorusGeometry(2.38, 0.05, 24, 120),
        new THREE.MeshStandardMaterial({
          color: 0xe7bd74,
          roughness: 0.2,
          metalness: 0.85,
          emissive: 0x614414,
          emissiveIntensity: 0.4,
        })
      );
      goldArch.position.y = 0.15;
      rootGroup.add(goldArch);

      const emeraldInnerArch = new THREE.Mesh(
        new THREE.TorusGeometry(2.26, 0.035, 20, 120),
        new THREE.MeshStandardMaterial({
          color: 0x1e6b3b,
          emissive: 0x269952,
          emissiveIntensity: 0.65,
          roughness: 0.25,
          metalness: 0.5,
        })
      );
      emeraldInnerArch.position.y = 0.15;
      rootGroup.add(emeraldInnerArch);

      // Emerald Pedestal Tray & Compost Dome
      const trayMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(2.15, 1.85, 0.34, 48),
        new THREE.MeshStandardMaterial({
          color: 0x16522e,
          roughness: 0.35,
          metalness: 0.4,
        })
      );
      trayMesh.position.y = -0.98;
      rootGroup.add(trayMesh);

      const compostDome = new THREE.Mesh(
        new THREE.SphereGeometry(2.05, 42, 24, 0, Math.PI * 2, 0, Math.PI * 0.35),
        new THREE.MeshStandardMaterial({
          color: 0x201913,
          roughness: 0.96,
        })
      );
      compostDome.position.y = -1.68;
      rootGroup.add(compostDome);

      // Cluster of sculpted bright-white button mushrooms
      const specs = [
        { x: 0, y: -0.55, z: 0.15, s: 1.48, rx: 0.02, rz: -0.03 },
        { x: -0.95, y: -0.62, z: 0.42, s: 1.05, rx: 0.08, rz: 0.12 },
        { x: 0.98, y: -0.6, z: 0.36, s: 1.1, rx: -0.05, rz: -0.1 },
        { x: -0.58, y: -0.64, z: -0.78, s: 0.88, rx: -0.1, rz: 0.08 },
        { x: 0.68, y: -0.62, z: -0.74, s: 0.92, rx: 0.06, rz: -0.09 },
        { x: -1.42, y: -0.7, z: -0.15, s: 0.65, rx: 0.12, rz: 0.16 },
        { x: 1.42, y: -0.68, z: -0.22, s: 0.68, rx: -0.1, rz: -0.14 },
      ];
      animatedRefs.mushrooms = specs.map((sp) => {
        const m = createButtonMushroomMesh(sp.s);
        m.position.set(sp.x, sp.y, sp.z);
        m.rotation.set(sp.rx, Math.random() * Math.PI, sp.rz);
        rootGroup.add(m);
        return m;
      });

      // Floating pearl & gold spheres around the arch (matching frame 00:04)
      const spheres: THREE.Mesh[] = [];
      const spherePositions = [
        [-2.8, 1.4, -0.5, 0.14, 0xe7bd74],
        [2.7, 1.6, -0.6, 0.11, 0xfaf7ef],
        [-2.5, -1.2, 0.8, 0.1, 0x45d67e],
        [2.65, -0.95, 0.75, 0.13, 0xe7bd74],
      ] as const;
      spherePositions.forEach(([x, y, z, r, col]) => {
        const s = new THREE.Mesh(
          new THREE.SphereGeometry(r, 24, 24),
          new THREE.MeshStandardMaterial({
            color: col,
            roughness: 0.2,
            metalness: 0.7,
          })
        );
        s.position.set(x, y, z);
        rootGroup.add(s);
        spheres.push(s);
      });
      animatedRefs.spheres = spheres;
    } else if (mode === 'medallion') {
      camera.position.set(0, 1.1, 6.2);
      const ringGroup = new THREE.Group();
      animatedRefs.ringGroup = ringGroup;
      rootGroup.add(ringGroup);

      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(1.48, 1.48, 0.16, 64),
        new THREE.MeshStandardMaterial({
          color: 0x175a31,
          roughness: 0.25,
          metalness: 0.48,
        })
      );
      disc.rotation.x = Math.PI / 2;
      ringGroup.add(disc);

      const goldRim = new THREE.Mesh(
        new THREE.TorusGeometry(1.54, 0.065, 20, 96),
        new THREE.MeshStandardMaterial({
          color: 0xe7bd74,
          roughness: 0.18,
          metalness: 0.88,
          emissive: 0x5c3e12,
          emissiveIntensity: 0.38,
        })
      );
      ringGroup.add(goldRim);

      const centerMushroom = createButtonMushroomMesh(1.12);
      centerMushroom.position.set(0, -0.55, 0.22);
      ringGroup.add(centerMushroom);

      const orbitNodes: THREE.Mesh[] = [];
      for (let i = 0; i < 7; i++) {
        const node = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 24, 24),
          new THREE.MeshStandardMaterial({
            color: i % 2 === 0 ? 0xe7bd74 : 0x52d180,
            emissive: i % 2 === 0 ? 0x8a5d1c : 0x1e7a41,
            emissiveIntensity: 0.65,
            roughness: 0.2,
            metalness: 0.6,
          })
        );
        orbitNodes.push(node);
        rootGroup.add(node);
      }
      animatedRefs.orbitNodes = orbitNodes;

      const orbitTrack = new THREE.Mesh(
        new THREE.TorusGeometry(2.55, 0.018, 12, 96),
        new THREE.MeshBasicMaterial({ color: 0xe7bd74, transparent: true, opacity: 0.4 })
      );
      rootGroup.add(orbitTrack);
    } else if (mode === 'growroom') {
      // Symmetrical Cleanroom Corridor Aisle (matching video frames 00:08 - 00:10!)
      camera.position.set(0, 0.45, 5.4);

      const steelMat = new THREE.MeshStandardMaterial({
        color: 0xb7c7bf,
        metalness: 0.82,
        roughness: 0.24,
      });

      const floorMat = new THREE.MeshStandardMaterial({
        color: 0x0b1f14,
        metalness: 0.45,
        roughness: 0.25,
      });
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 11), floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -1.75;
      rootGroup.add(floor);

      // Cleanroom Back Wall & Airlock Door
      const backWall = new THREE.Mesh(
        new THREE.PlaneGeometry(9.5, 5.2),
        new THREE.MeshStandardMaterial({ color: 0x172b20, roughness: 0.6 })
      );
      backWall.position.set(0, 0.6, -4.6);
      rootGroup.add(backWall);

      const doorFrame = new THREE.Mesh(
        new THREE.BoxGeometry(1.55, 2.9, 0.14),
        new THREE.MeshStandardMaterial({ color: 0x9cb0a5, metalness: 0.7, roughness: 0.28 })
      );
      doorFrame.position.set(0, -0.25, -4.5);
      rootGroup.add(doorFrame);

      const doorGlass = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.72, 0.18),
        new THREE.MeshStandardMaterial({
          color: 0x9de6bf,
          emissive: 0x2a7a4d,
          emissiveIntensity: 0.45,
          roughness: 0.1,
        })
      );
      doorGlass.position.set(0, 0.28, -4.48);
      rootGroup.add(doorGlass);

      // Ceiling LED Panels
      const ledMat = new THREE.MeshBasicMaterial({ color: 0xebfff3 });
      for (let z = -3.4; z <= 2.2; z += 1.8) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.55), ledMat);
        panel.position.set(0, 2.38, z);
        rootGroup.add(panel);
      }

      const myceliumMat = new THREE.MeshStandardMaterial({
        color: 0x261d15,
        roughness: 0.92,
      });
      animatedRefs.myceliumMat = myceliumMat;

      const mushrooms: THREE.Group[] = [];
      const sides = [-2.25, 2.25];
      const tierY = [-1.2, -0.05, 1.1];

      sides.forEach((sideX) => {
        // Vertical Rack Posts
        [-3.9, -1.4, 1.2].forEach((zPos) => {
          [-0.65, 0.65].forEach((dx) => {
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.6, 12), steelMat);
            post.position.set(sideX + dx, 0.05, zPos);
            rootGroup.add(post);
          });
        });

        tierY.forEach((y) => {
          const tray = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 5.6), steelMat);
          tray.position.set(sideX, y, -1.35);
          rootGroup.add(tray);

          const bed = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.18, 5.4), myceliumMat);
          bed.position.set(sideX, y + 0.14, -1.35);
          rootGroup.add(bed);

          // Rows of mushrooms facing aisle
          for (let mz = -3.6; mz <= 1.0; mz += 0.66) {
            const innerX = sideX + (sideX < 0 ? 0.3 : -0.3);
            const outerX = sideX + (sideX < 0 ? -0.22 : 0.22);
            const m1 = createButtonMushroomMesh(0.42);
            m1.position.set(innerX, y + 0.22, mz);
            rootGroup.add(m1);
            mushrooms.push(m1);

            const m2 = createButtonMushroomMesh(0.36);
            m2.position.set(outerX, y + 0.22, mz + 0.28);
            rootGroup.add(m2);
            mushrooms.push(m2);
          }
        });
      });

      animatedRefs.mushrooms = mushrooms;
    } else if (mode === 'circular') {
      // Intersecting Dual Emerald & Gold Orbital Energy Rings (matching video frame 00:12!)
      camera.position.set(0, 1.15, 6.1);

      const emeraldRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.15, 0.075, 24, 140),
        new THREE.MeshStandardMaterial({
          color: 0x34c26b,
          emissive: 0x249c53,
          emissiveIntensity: 0.95,
          roughness: 0.2,
          metalness: 0.5,
        })
      );
      emeraldRing.rotation.set(Math.PI / 2.9, 0.32, 0);
      rootGroup.add(emeraldRing);
      animatedRefs.emeraldRing = emeraldRing;

      const goldRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.35, 0.065, 24, 140),
        new THREE.MeshStandardMaterial({
          color: 0xe7bd74,
          emissive: 0x9e6c1c,
          emissiveIntensity: 0.85,
          roughness: 0.18,
          metalness: 0.85,
        })
      );
      goldRing.rotation.set(-Math.PI / 3.1, -0.35, 0.2);
      rootGroup.add(goldRing);
      animatedRefs.goldRing = goldRing;

      // Central Mushroom & SoilRaja Emblem Sphere
      const centerM = createButtonMushroomMesh(1.18);
      centerM.position.set(0, -0.45, 0);
      rootGroup.add(centerM);

      const orbitNodes: THREE.Mesh[] = [];
      const colors = [0xe7bd74, 0xfaf7ef, 0x34c26b, 0xe7bd74];
      for (let i = 0; i < 4; i++) {
        const s = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 24, 24),
          new THREE.MeshStandardMaterial({
            color: colors[i],
            emissive: colors[i],
            emissiveIntensity: 0.35,
            roughness: 0.2,
            metalness: 0.6,
          })
        );
        orbitNodes.push(s);
        rootGroup.add(s);
      }
      animatedRefs.orbitNodes = orbitNodes;
    } else if (mode === 'broadcast') {
      camera.position.set(0, 1.8, 6.2);
      const planeGeo = new THREE.PlaneGeometry(8.5, 5.5, 42, 28);
      planeGeo.rotateX(-Math.PI / 2.2);
      const waveMesh = new THREE.Mesh(
        planeGeo,
        new THREE.MeshStandardMaterial({
          color: 0x258549,
          wireframe: true,
          transparent: true,
          opacity: 0.42,
        })
      );
      waveMesh.position.y = -0.65;
      rootGroup.add(waveMesh);
      animatedRefs.waveMesh = waveMesh;

      const ringGroup = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const r = new THREE.Mesh(
          new THREE.TorusGeometry(1.1 + i * 0.65, 0.028, 16, 80),
          new THREE.MeshStandardMaterial({
            color: i % 2 === 1 ? 0xe7bd74 : 0x4be384,
            emissive: i % 2 === 1 ? 0x8f621b : 0x1f8c4a,
            emissiveIntensity: 0.75,
          })
        );
        r.rotation.x = Math.PI / 2;
        r.position.y = -0.2 + i * 0.32;
        ringGroup.add(r);
      }
      const centerM = createButtonMushroomMesh(1.0);
      centerM.position.y = -0.4;
      ringGroup.add(centerM);
      rootGroup.add(ringGroup);
      animatedRefs.ringGroup = ringGroup;
    } else if (mode === 'location') {
      camera.position.set(0, 2.5, 6.0);
      const terrainGeo = new THREE.PlaneGeometry(8, 6, 32, 24);
      terrainGeo.rotateX(-Math.PI / 2);
      const pos = terrainGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vz = pos.getZ(i);
        pos.setY(i, Math.sin(vx * 0.8) * Math.cos(vz * 0.8) * 0.26 - 0.85);
      }
      terrainGeo.computeVertexNormals();
      const terrain = new THREE.Mesh(
        terrainGeo,
        new THREE.MeshStandardMaterial({
          color: 0x248249,
          wireframe: true,
          transparent: true,
          opacity: 0.55,
        })
      );
      rootGroup.add(terrain);

      const pinBeacon = new THREE.Group();
      const beaconM = createButtonMushroomMesh(1.08);
      beaconM.position.y = 0.25;
      pinBeacon.add(beaconM);

      const radar = new THREE.Mesh(
        new THREE.TorusGeometry(1.22, 0.03, 14, 64),
        new THREE.MeshStandardMaterial({
          color: 0xe7bd74,
          emissive: 0xa17022,
          emissiveIntensity: 0.85,
        })
      );
      radar.rotation.x = Math.PI / 2;
      radar.position.y = -0.45;
      pinBeacon.add(radar);

      rootGroup.add(pinBeacon);
      animatedRefs.pinBeacon = pinBeacon;
    }

    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let lastX = 0;
    let dragRotationY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (isDragging && interactive) {
        dragRotationY += (e.clientX - lastX) * 0.008;
        lastX = e.clientX;
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      isDragging = true;
      lastX = e.clientX;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (mode === 'growroom') {
        // Gentle aisle look-around instead of full 360 spin so symmetrical corridor reads clearly!
        rootGroup.rotation.y += ((pointerX * 0.14 + dragRotationY * 0.35) - rootGroup.rotation.y) * 0.06;
        rootGroup.rotation.x += ((pointerY * 0.06) - rootGroup.rotation.x) * 0.06;
      } else {
        rootGroup.rotation.y += ((t * 0.16 + dragRotationY + pointerX * 0.25) - rootGroup.rotation.y) * 0.06;
        rootGroup.rotation.x += ((pointerY * 0.1) - rootGroup.rotation.x) * 0.06;
      }

      const posAttr = particleGeo.attributes.position as THREE.BufferAttribute;
      const { humidity: liveHumidity, temperature: liveTemp, stage: liveStage } = stateRef.current;
      const mistFactor = mode === 'growroom' ? 0.5 + (liveHumidity / 100) * 1.45 : 1;

      if (mode === 'growroom') {
        particleMat.opacity = Math.min(0.95, 0.22 + ((liveHumidity - 55) / 45) * 0.72);
        emeraldRim.intensity = 2.6 + ((liveHumidity - 60) / 35) * 4.2;
        goldLight.intensity = 1.6 + ((liveTemp - 14) / 14) * 2.8;
      }

      for (let i = 0; i < particleCount; i++) {
        let py = posAttr.getY(i) + (mode === 'growroom' ? -1 : 1) * particleSpeeds[i] * 0.006 * mistFactor;
        if (py > 3.2) py = -3.0;
        if (py < -3.0) py = 3.2;
        posAttr.setY(i, py);
      }
      posAttr.needsUpdate = true;

      if (mode === 'hero') {
        if (animatedRefs.mushrooms) {
          animatedRefs.mushrooms.forEach((m, idx) => {
            m.position.y = (idx === 0 ? -0.55 : -0.62) + Math.sin(t * 1.2 + idx * 0.9) * 0.022;
          });
        }
        if (animatedRefs.spheres) {
          animatedRefs.spheres.forEach((sp, idx) => {
            sp.position.y += Math.sin(t * 1.5 + idx) * 0.0025;
          });
        }
      }

      if (mode === 'medallion') {
        if (animatedRefs.ringGroup) {
          animatedRefs.ringGroup.rotation.y = Math.sin(t * 0.55) * 0.28;
        }
        if (animatedRefs.orbitNodes) {
          animatedRefs.orbitNodes.forEach((node, idx) => {
            const angle = t * 0.45 + (idx / 7) * Math.PI * 2;
            node.position.set(Math.cos(angle) * 2.55, Math.sin(angle) * 2.55, Math.sin(t + idx) * 0.22);
          });
        }
      }

      if (mode === 'growroom' && animatedRefs.mushrooms && animatedRefs.myceliumMat) {
        const targetScale =
          liveStage === 'compost'
            ? 0.03
            : liveStage === 'mycelium'
              ? 0.16
              : liveStage === 'pinning'
                ? 0.34
                : 0.46;
        animatedRefs.mushrooms.forEach((m, idx) => {
          const pulse = targetScale + Math.sin(t * 1.4 + idx * 0.5) * 0.01;
          m.scale.lerp(new THREE.Vector3(pulse, pulse, pulse), 0.08);
        });
        const myceliumColor =
          liveStage === 'compost'
            ? new THREE.Color(0x271c13)
            : liveStage === 'mycelium'
              ? new THREE.Color(0x8fa193)
              : new THREE.Color(0x3a473d);
        animatedRefs.myceliumMat.color.lerp(myceliumColor, 0.06);
      }

      if (mode === 'circular') {
        if (animatedRefs.emeraldRing) animatedRefs.emeraldRing.rotation.z = t * 0.45;
        if (animatedRefs.goldRing) animatedRefs.goldRing.rotation.z = -t * 0.38;
        if (animatedRefs.orbitNodes) {
          animatedRefs.orbitNodes.forEach((node, idx) => {
            const angle = t * 0.72 + (idx / 4) * Math.PI * 2;
            node.position.set(Math.cos(angle) * 2.25, Math.sin(angle) * 0.85, Math.sin(angle) * 1.75);
          });
        }
      }

      if (mode === 'broadcast' && animatedRefs.waveMesh) {
        const wavePos = animatedRefs.waveMesh.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < wavePos.count; i++) {
          const wx = wavePos.getX(i);
          const wz = wavePos.getZ(i);
          wavePos.setY(i, Math.sin(wx * 1.1 + t * 2.0) * Math.cos(wz * 1.1 + t * 1.6) * 0.26);
        }
        wavePos.needsUpdate = true;
      }

      if (mode === 'location' && animatedRefs.pinBeacon) {
        animatedRefs.pinBeacon.position.y = Math.sin(t * 1.8) * 0.14;
      }

      camera.lookAt(0, 0.1, 0);
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
    };
  }, [mode, interactive]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full select-none ${interactive ? 'cursor-grab active:cursor-grabbing' : ''} ${className}`}
      aria-label={`Interactive 3D visualization (${mode})`}
    />
  );
};
