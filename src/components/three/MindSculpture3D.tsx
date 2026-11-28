import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type MindStage = 'think' | 'learn' | 'grow';

interface MindSculpture3DProps {
  activeStage?: MindStage;
  onStageChange?: (stage: MindStage) => void;
  theme?: 'ivory' | 'midnight';
  showDock?: boolean;
  className?: string;
}

interface NodeTarget {
  think: THREE.Vector3;
  learn: THREE.Vector3;
  grow: THREE.Vector3;
  phase: number;
}

// Pre-allocated math helpers outside render loop (zero GC)
const _targetPos = new THREE.Vector3();
const _midVec = new THREE.Vector3();
const _dirVec = new THREE.Vector3();
const _upAxis = new THREE.Vector3(0, 1, 0);
const _quat = new THREE.Quaternion();

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 124);
    grad.addColorStop(0, 'rgba(16, 27, 45, 0.34)');
    grad.addColorStop(0.5, 'rgba(16, 27, 45, 0.12)');
    grad.addColorStop(1, 'rgba(16, 27, 45, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const MindSculpture3D: React.FC<MindSculpture3DProps> = ({
  activeStage = 'think',
  onStageChange,
  theme = 'ivory',
  showDock = true,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<MindStage>(activeStage);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const visibleRef = useRef(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    stageRef.current = activeStage;
  }, [activeStage]);

  useEffect(() => {
    const mount = canvasMountRef.current;
    const wrapper = containerRef.current;
    if (!mount || !wrapper) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const testCanvas = document.createElement('canvas');
        const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = theme === 'midnight' ? 1.18 : 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initialW = Math.max(mount.clientWidth, 300);
    const initialH = Math.max(mount.clientHeight, 300);
    renderer.setSize(initialW, initialH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = theme === 'midnight' ? 0x101b2d : 0xebe5d9;
    scene.fog = new THREE.FogExp2(bgHex, 0.032);

    const camera = new THREE.PerspectiveCamera(36, initialW / initialH, 0.1, 100);
    camera.position.set(0, 0.45, 7.6);
    camera.lookAt(0, 0, 0);

    // Mandatory Studio Environment Reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // 3-Point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(
      theme === 'midnight' ? 0xcad6ea : 0xfaf8f4,
      theme === 'midnight' ? 0x0b1220 : 0xb8af9f,
      theme === 'midnight' ? 0.95 : 1.05
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6e8, theme === 'midnight' ? 2.1 : 2.35);
    keyLight.position.set(4.5, 6.2, 5.4);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      const d = 4;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc1ab87, 1.35);
    rimLight.position.set(-5.2, 2.8, -4.2);
    scene.add(rimLight);

    // Materials (varied roughness & metalness across adjacent sculptural parts)
    const navyCeramicMat = new THREE.MeshPhysicalMaterial({
      color: theme === 'midnight' ? 0x263a5c : 0x202f49,
      roughness: 0.24,
      metalness: 0.12,
      clearcoat: 0.92,
      clearcoatRoughness: 0.14,
    });

    const ivoryPorcelainMat = new THREE.MeshStandardMaterial({
      color: 0xfaf8f4,
      roughness: 0.54,
      metalness: 0.04,
    });

    const champagneMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0xc1ab87,
      roughness: 0.18,
      metalness: 0.92,
      anisotropy: 0.8,
      anisotropyRotation: 0.35,
    });

    const filamentMat = new THREE.MeshPhysicalMaterial({
      color: theme === 'midnight' ? 0xd9c6a4 : 0x778597,
      roughness: 0.28,
      metalness: 0.65,
      transparent: true,
      opacity: 0.72,
    });

    const glassCoreMat = new THREE.MeshPhysicalMaterial({
      color: theme === 'midnight' ? 0xebe5d9 : 0x202f49,
      roughness: 0.08,
      metalness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.78,
      transparent: true,
      opacity: isSoftwareGl ? 0.38 : 1,
      ior: 1.52,
      thickness: 1.2,
      clearcoat: 1.0,
    });

    // Composite Sculpture Root Group
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(0, 0.12, 0);
    scene.add(sculptureGroup);

    // Part 1: Architectural Meridian Outer Ring (Navy Ceramic)
    const outerArcGeo = new THREE.TorusGeometry(1.78, 0.055, 24, 110);
    const outerArcMesh = new THREE.Mesh(outerArcGeo, navyCeramicMat);
    outerArcMesh.castShadow = !isSoftwareGl;
    outerArcMesh.receiveShadow = !isSoftwareGl;
    sculptureGroup.add(outerArcMesh);

    // Part 2: Inclined Ivory Porcelain Ring
    const innerRingGeo = new THREE.TorusGeometry(1.36, 0.042, 20, 96);
    const innerRingMesh = new THREE.Mesh(innerRingGeo, ivoryPorcelainMat);
    innerRingMesh.rotation.set(Math.PI * 0.28, Math.PI * 0.16, 0);
    innerRingMesh.castShadow = !isSoftwareGl;
    sculptureGroup.add(innerRingMesh);

    // Part 3: Champagne Precision Orbit Ring
    const accentRingGeo = new THREE.TorusGeometry(1.04, 0.018, 16, 84);
    const accentRingMesh = new THREE.Mesh(accentRingGeo, champagneMetalMat);
    accentRingMesh.rotation.set(-Math.PI * 0.34, Math.PI * 0.24, 0);
    sculptureGroup.add(accentRingMesh);

    // Part 4: Faceted Core Polyhedron (Translucent/Glass Inner Mind Core)
    const coreGeo = new THREE.IcosahedronGeometry(0.46, 1);
    const coreMesh = new THREE.Mesh(coreGeo, glassCoreMat);
    coreMesh.castShadow = !isSoftwareGl;
    sculptureGroup.add(coreMesh);

    // Part 5: Sculptural Lathe Plinth Halo beneath the sculpture
    const lathePoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.62, 0.0),
      new THREE.Vector2(0.56, 0.045),
      new THREE.Vector2(0.28, 0.075),
      new THREE.Vector2(0.0, 0.075),
    ];
    const plinthGeo = new THREE.LatheGeometry(lathePoints, 48);
    const plinthMesh = new THREE.Mesh(plinthGeo, navyCeramicMat);
    plinthMesh.position.set(0, -2.06, 0);
    plinthMesh.receiveShadow = !isSoftwareGl;
    sculptureGroup.add(plinthMesh);

    // Contact Shadow Grounding Plane
    const shadowTex = createContactShadowTexture();
    const shadowPlaneGeo = new THREE.PlaneGeometry(3.8, 3.8);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: theme === 'midnight' ? 0.55 : 0.42,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -2.08, 0);
    scene.add(shadowPlane);

    // Part 6: 14 Neural Nodes with 3-Stage Morph Positions (Think -> Learn -> Grow)
    const nodeCount = 14;
    const nodeTargets: NodeTarget[] = [];
    const nodePositions: THREE.Vector3[] = [];
    const nodeMeshes: THREE.Mesh[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.088, 24, 24);

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      // Think: dispersed exploratory constellation
      const rThink = 1.45 + (i % 3) * 0.28;
      const thinkVec = new THREE.Vector3(
        rThink * Math.sin(phi) * Math.cos(theta),
        rThink * Math.cos(phi) * 0.92,
        rThink * Math.sin(phi) * Math.sin(theta)
      );

      // Learn: structured symmetric octahedral/lattice alignment
      const ringLayer = i < 6 ? 0.72 : i < 12 ? -0.72 : 0;
      const idxInLayer = i % 6;
      const angleLearn = (idxInLayer / 6) * Math.PI * 2;
      const rLearn = i >= 12 ? 0.0 : 1.05;
      const learnVec =
        i >= 12
          ? new THREE.Vector3(0, i === 12 ? 1.25 : -1.25, 0)
          : new THREE.Vector3(
              Math.cos(angleLearn) * rLearn,
              ringLayer,
              Math.sin(angleLearn) * rLearn
            );

      // Grow: expanded luminous architectural crown
      const rGrow = 1.56 + (i % 2) * 0.34;
      const growVec = new THREE.Vector3(
        rGrow * Math.sin(phi) * Math.cos(theta + 0.45),
        rGrow * Math.cos(phi) * 1.12 + 0.14,
        rGrow * Math.sin(phi) * Math.sin(theta + 0.45)
      );

      nodeTargets.push({
        think: thinkVec,
        learn: learnVec,
        grow: growVec,
        phase: i * 0.62,
      });
      nodePositions.push(thinkVec.clone());

      const mat = i % 3 === 0 ? champagneMetalMat : i % 3 === 1 ? navyCeramicMat : ivoryPorcelainMat;
      const sphere = new THREE.Mesh(nodeGeo, mat);
      sphere.scale.setScalar(i % 3 === 0 ? 1.15 : 0.88);
      sphere.castShadow = !isSoftwareGl;
      sculptureGroup.add(sphere);
      nodeMeshes.push(sphere);
    }

    // Part 7: Connecting Filaments between adjacent nodes
    const edgePairs: [number, number][] = [];
    for (let i = 0; i < nodeCount; i++) {
      edgePairs.push([i, (i + 1) % nodeCount]);
      edgePairs.push([i, (i + 3) % nodeCount]);
    }
    const edgeGeo = new THREE.CylinderGeometry(0.011, 0.011, 1, 8);
    const edgeMeshes: THREE.Mesh[] = [];
    for (let e = 0; e < edgePairs.length; e++) {
      const edgeMesh = new THREE.Mesh(edgeGeo, filamentMat);
      sculptureGroup.add(edgeMesh);
      edgeMeshes.push(edgeMesh);
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer interactivity
    const handlePointerMove = (e: PointerEvent) => {
      const rect = wrapper.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerRef.current.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    const handlePointerLeave = () => {
      pointerRef.current.targetX = 0;
      pointerRef.current.targetY = 0;
    };
    wrapper.addEventListener('pointermove', handlePointerMove, { passive: true });
    wrapper.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    // Resize observer
    const handleResize = () => {
      if (!mount) return;
      const w = Math.max(mount.clientWidth, 260);
      const h = Math.max(mount.clientHeight, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);

    // Pause offscreen animations
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(wrapper);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let currentCoreScale = 1;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateScene(delta: number) {
      const motionFactor = prefersReducedMotion ? 0 : 1;
      elapsed += delta * motionFactor;

      const stage = stageRef.current;

      // Damped pointer parallax
      pointerRef.current.x = THREE.MathUtils.damp(
        pointerRef.current.x,
        pointerRef.current.targetX,
        4.5,
        delta
      );
      pointerRef.current.y = THREE.MathUtils.damp(
        pointerRef.current.y,
        pointerRef.current.targetY,
        4.5,
        delta
      );

      const baseRotSpeed = stage === 'think' ? 0.16 : stage === 'learn' ? 0.11 : 0.14;
      sculptureGroup.rotation.y =
        elapsed * baseRotSpeed + pointerRef.current.x * 0.34;
      sculptureGroup.rotation.x =
        Math.sin(elapsed * 0.35) * 0.06 * motionFactor - pointerRef.current.y * 0.22;

      // Ring articulation per stage
      const targetOuterTilt = stage === 'think' ? 0.18 : stage === 'learn' ? 0.0 : 0.42;
      outerArcMesh.rotation.x = THREE.MathUtils.damp(
        outerArcMesh.rotation.x,
        targetOuterTilt + elapsed * 0.12 * motionFactor,
        3.5,
        delta
      );
      innerRingMesh.rotation.z = elapsed * -0.18 * motionFactor;
      accentRingMesh.rotation.y = elapsed * 0.25 * motionFactor;

      const targetCoreScale = stage === 'think' ? 0.88 : stage === 'learn' ? 1.04 : 1.24;
      currentCoreScale = THREE.MathUtils.damp(currentCoreScale, targetCoreScale, 4, delta);
      coreMesh.scale.setScalar(currentCoreScale);
      coreMesh.rotation.y = -elapsed * 0.22 * motionFactor;

      // Filament opacity evolves across Think -> Learn -> Grow
      const targetFilamentOpacity = stage === 'think' ? 0.35 : stage === 'learn' ? 0.78 : 0.92;
      filamentMat.opacity = THREE.MathUtils.damp(
        filamentMat.opacity,
        targetFilamentOpacity,
        4,
        delta
      );

      // Node interpolation
      for (let i = 0; i < nodeCount; i++) {
        const nt = nodeTargets[i];
        const refVec = stage === 'think' ? nt.think : stage === 'learn' ? nt.learn : nt.grow;
        const bob = Math.sin(elapsed * 1.1 + nt.phase) * (stage === 'think' ? 0.09 : 0.035) * motionFactor;
        _targetPos.set(refVec.x, refVec.y + bob, refVec.z);

        nodePositions[i].x = THREE.MathUtils.damp(nodePositions[i].x, _targetPos.x, 4.2, delta);
        nodePositions[i].y = THREE.MathUtils.damp(nodePositions[i].y, _targetPos.y, 4.2, delta);
        nodePositions[i].z = THREE.MathUtils.damp(nodePositions[i].z, _targetPos.z, 4.2, delta);
        nodeMeshes[i].position.copy(nodePositions[i]);
      }

      // Connective filaments aligned between live node positions
      for (let e = 0; e < edgePairs.length; e++) {
        const [aIdx, bIdx] = edgePairs[e];
        const aPos = nodePositions[aIdx];
        const bPos = nodePositions[bIdx];

        _midVec.addVectors(aPos, bPos).multiplyScalar(0.5);
        _dirVec.subVectors(bPos, aPos);
        const dist = _dirVec.length();

        const edge = edgeMeshes[e];
        edge.position.copy(_midVec);
        if (dist > 0.0001) {
          _dirVec.divideScalar(dist);
          _quat.setFromUnitVectors(_upAxis, _dirVec);
          edge.quaternion.copy(_quat);
        }
        edge.scale.set(1, dist, 1);
      }
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (visibleRef.current) {
        updateScene(delta);
        renderer.render(scene, camera);
      }

      if (prefersReducedMotion) {
        return; // Render once cleanly for reduced-motion preference
      }
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    // Initial synchronous update + start loop
    updateScene(0.016);
    renderer.render(scene, camera);
    if (!prefersReducedMotion) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      wrapper.removeEventListener('pointermove', handlePointerMove);
      wrapper.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      outerArcGeo.dispose();
      innerRingGeo.dispose();
      accentRingGeo.dispose();
      coreGeo.dispose();
      plinthGeo.dispose();
      shadowPlaneGeo.dispose();
      nodeGeo.dispose();
      edgeGeo.dispose();
      shadowTex.dispose();
      envTexture.dispose();

      navyCeramicMat.dispose();
      ivoryPorcelainMat.dispose();
      champagneMetalMat.dispose();
      filamentMat.dispose();
      glassCoreMat.dispose();
      shadowPlaneMat.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  // Re-render once when stage changes under prefers-reduced-motion
  const stages: { key: MindStage; label: string; caption: string }[] = [
    { key: 'think', label: 'Think.', caption: 'Curiosity & open inquiry' },
    { key: 'learn', label: 'Learn.', caption: 'Coherent structure emerges' },
    { key: 'grow', label: 'Grow.', caption: 'Expanded capability' },
  ];

  const isMidnight = theme === 'midnight';

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full min-h-[420px] select-none ${className}`}
    >
      {/* Isolated WebGL mount container */}
      <div
        ref={canvasMountRef}
        className="w-full h-full"
        aria-label="Interactive 3D sculpture illustrating Think, Learn, Grow"
      />

      {/* Graceful fallback if WebGL is unavailable */}
      {!webglReady && (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <svg
            viewBox="0 0 320 320"
            className="w-72 h-72"
            fill="none"
            aria-label="Manthan Minds architectural Mind in Motion emblem"
          >
            <circle
              cx="160"
              cy="160"
              r="128"
              stroke={isMidnight ? '#EBE5D9' : '#202F49'}
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
            <circle
              cx="160"
              cy="160"
              r="92"
              stroke="#C1AB87"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeDasharray="4 5"
            />
            <polygon
              points="160,74 234,202 86,202"
              stroke={isMidnight ? '#FAF8F4' : '#202F49'}
              strokeWidth="1.5"
              strokeOpacity="0.7"
            />
            <circle cx="160" cy="74" r="6" fill="#C1AB87" />
            <circle cx="234" cy="202" r="6" fill={isMidnight ? '#FAF8F4' : '#202F49'} />
            <circle cx="86" cy="202" r="6" fill={isMidnight ? '#FAF8F4' : '#202F49'} />
            <circle cx="160" cy="160" r="14" fill="#C1AB87" fillOpacity="0.85" />
          </svg>
        </div>
      )}

      {/* Ergonomic Bottom Control Dock (Solid/RGBA only — zero backdrop-filter over WebGL) */}
      {showDock && onStageChange && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            className={`px-3 py-1 text-[11px] font-medium tracking-wide rounded-t-lg border border-b-0 transition-colors cursor-pointer ${
              isMidnight
                ? 'bg-[#101B2D]/90 text-[#EBE5D9]/80 border-[#EBE5D9]/15 hover:text-[#FAF8F4]'
                : 'bg-[#FAF8F4]/95 text-[#202F49]/75 border-[#202F49]/12 hover:text-[#202F49]'
            }`}
          >
            {dockCollapsed ? '▴ Mind in Motion' : '▾ Hide Controls'}
          </button>

          {!dockCollapsed && (
            <div
              className={`flex items-center gap-1 p-1.5 rounded-xl border shadow-lg ${
                isMidnight
                  ? 'bg-[#101B2D]/92 border-[#EBE5D9]/18'
                  : 'bg-[#FAF8F4]/95 border-[#202F49]/12'
              }`}
              role="tablist"
              aria-label="Sculpture stage selector"
            >
              {stages.map((item) => {
                const selected = activeStage === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onStageChange(item.key)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      selected
                        ? isMidnight
                          ? 'bg-[#EBE5D9] text-[#101B2D] shadow-sm'
                          : 'bg-[#202F49] text-[#FAF8F4] shadow-sm'
                        : isMidnight
                          ? 'text-[#EBE5D9]/75 hover:text-[#FAF8F4]'
                          : 'text-[#202F49]/70 hover:text-[#202F49]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
