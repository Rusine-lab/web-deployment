import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Layers, Pause, Play, RotateCcw } from 'lucide-react';

interface StudioSculpture3DProps {
  theme: 'light' | 'dark';
}

type CameraPreset = 'balanced' | 'orbit' | 'top';

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number]; label: string }
> = {
  balanced: { pos: [4.1, 2.75, 4.6], target: [0, 1.5, 0], label: 'Studio 3/4' },
  orbit: { pos: [5.2, 1.85, 0.6], target: [0, 1.5, 0], label: 'Profile' },
  top: { pos: [0.2, 5.6, 2.1], target: [0, 1.4, 0], label: 'Plan View' },
};

// Reusable math objects outside render loop (zero GC)
const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
    grad.addColorStop(0, 'rgba(20, 18, 14, 0.52)');
    grad.addColorStop(0.5, 'rgba(20, 18, 14, 0.20)');
    grad.addColorStop(1, 'rgba(20, 18, 14, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function StudioSculpture3D({ theme }: StudioSculpture3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  const explodedRef = useRef(false);
  const autoSpinRef = useRef(true);
  const presetTransitionRef = useRef<{ active: boolean; preset: CameraPreset }>({
    active: false,
    preset: 'balanced',
  });

  const [exploded, setExploded] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);
  const [activePreset, setActivePreset] = useState<CameraPreset>('balanced');
  const [hudCollapsed, setHudCollapsed] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const sceneRefs = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    plinthMat: THREE.MeshStandardMaterial;
    ceramicMat: THREE.MeshStandardMaterial;
  } | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    const refs = sceneRefs.current;
    if (!refs) return;
    const bgHex = theme === 'dark' ? 0x252821 : 0xf5efe4;
    refs.scene.background = new THREE.Color(bgHex);
    refs.scene.fog = new THREE.FogExp2(bgHex, 0.042);
    refs.plinthMat.color.setHex(theme === 'dark' ? 0x1c1e19 : 0x252821);
    refs.ceramicMat.color.setHex(theme === 'dark' ? 0xe7dfd0 : 0xfaf8f3);
  }, [theme]);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const initialBg = themeRef.current === 'dark' ? 0x252821 : 0xf5efe4;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(initialBg);
    scene.fog = new THREE.FogExp2(initialBg, 0.042);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS.balanced.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.balanced.target);
    controls.enableZoom = false; // Never hijack page scroll!
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.update();

    const onUserControlStart = () => {
      presetTransitionRef.current.active = false;
    };
    controls.addEventListener('start', onUserControlStart);

    // 3-Point Warm/Cool Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xfaf8f3, 0x3b3830, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.1);
    keyLight.position.set(4.5, 6.5, 4.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 20;
    const d = 3.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc5a46d, 1.05);
    rimLight.position.set(-4.2, 3.2, -3.5);
    scene.add(rimLight);

    // Track disposables cleanly
    const disposables: Array<{ dispose: () => void }> = [envRT];

    // Contact Grounding Plane
    const shadowTex = createContactShadowTexture();
    disposables.push(shadowTex);
    const shadowPlaneGeo = new THREE.PlaneGeometry(4.4, 4.4);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.45,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.004;
    scene.add(shadowPlane);
    disposables.push(shadowPlaneGeo, shadowPlaneMat);

    // Materials with >= 0.25 roughness contrast across adjacent parts
    const plinthMat = new THREE.MeshStandardMaterial({
      color: themeRef.current === 'dark' ? 0x262921 : 0x252821,
      roughness: 0.78,
      metalness: 0.14,
    });
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xc5a46d,
      metalness: 0.94,
      roughness: 0.16,
      anisotropy: 0.85,
      clearcoat: 0.35,
    });
    const terracottaMat = new THREE.MeshStandardMaterial({
      color: 0xa65b43,
      roughness: 0.56,
      metalness: 0.08,
    });
    const ceramicMat = new THREE.MeshStandardMaterial({
      color: themeRef.current === 'dark' ? 0xe7dfd0 : 0xfaf8f3,
      roughness: 0.42,
      metalness: 0.04,
    });
    const prismCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0xf3ebdd,
      metalness: 0.05,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.38 : 1.0,
      ior: 1.56,
      thickness: 1.1,
      attenuationColor: new THREE.Color(0xc5a46d),
      attenuationDistance: 1.8,
      clearcoat: 1.0,
      depthWrite: false,
    });
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x1c1e19,
      roughness: 0.32,
      metalness: 0.42,
    });

    disposables.push(plinthMat, goldMat, terracottaMat, ceramicMat, prismCoreMat, obsidianMat);

    // Master 8-Part Kinetic Craft Astrolabe Group (bottom flush at y = 0)
    const sculptureRoot = new THREE.Group();
    scene.add(sculptureRoot);

    // Part 1: Stepped LatheGeometry Obsidian Pedestal Plinth (y: 0 -> 0.38)
    const plinthProfile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(1.18, 0),
      new THREE.Vector2(1.18, 0.12),
      new THREE.Vector2(1.04, 0.16),
      new THREE.Vector2(0.92, 0.16),
      new THREE.Vector2(0.86, 0.28),
      new THREE.Vector2(0.46, 0.34),
      new THREE.Vector2(0.46, 0.42),
      new THREE.Vector2(0, 0.42),
    ];
    const plinthGeo = new THREE.LatheGeometry(plinthProfile, 48);
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.castShadow = !isSoftwareGl;
    plinthMesh.receiveShadow = !isSoftwareGl;
    sculptureRoot.add(plinthMesh);
    disposables.push(plinthGeo);

    // Part 2: Brass Pedestal Collar & Vertical Yoke Arms
    const collarGeo = new THREE.CylinderGeometry(0.49, 0.52, 0.06, 40);
    const collarMesh = new THREE.Mesh(collarGeo, goldMat);
    collarMesh.position.y = 0.44;
    sculptureRoot.add(collarMesh);
    disposables.push(collarGeo);

    // Kinetic assembly center at y = 1.62
    const kineticCenter = new THREE.Group();
    kineticCenter.position.y = 1.62;
    sculptureRoot.add(kineticCenter);

    // Part 3: Brushed Champagne Gold Outer Gimbal Ring + 24 Calibrated Degree Pins (InstancedMesh)
    const outerGimbalGroup = new THREE.Group();
    kineticCenter.add(outerGimbalGroup);

    const outerRingGeo = new THREE.TorusGeometry(1.16, 0.045, 24, 96);
    const outerRingMesh = new THREE.Mesh(outerRingGeo, goldMat);
    outerRingMesh.castShadow = !isSoftwareGl;
    outerGimbalGroup.add(outerRingMesh);
    disposables.push(outerRingGeo);

    const pinGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.085, 8);
    const pinCount = 24;
    const pinInstanced = new THREE.InstancedMesh(pinGeo, obsidianMat, pinCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < pinCount; i++) {
      const theta = (i / pinCount) * Math.PI * 2;
      dummy.position.set(Math.cos(theta) * 1.16, Math.sin(theta) * 1.16, 0);
      dummy.rotation.set(0, 0, theta + Math.PI / 2);
      dummy.scale.setScalar(i % 6 === 0 ? 1.35 : 0.85);
      dummy.updateMatrix();
      pinInstanced.setMatrixAt(i, dummy.matrix);
    }
    pinInstanced.instanceMatrix.needsUpdate = true;
    pinInstanced.computeBoundingSphere();
    outerGimbalGroup.add(pinInstanced);
    disposables.push(pinGeo);

    // Part 4: Burnt Terracotta Mid Orbital Ring
    const midRingGroup = new THREE.Group();
    kineticCenter.add(midRingGroup);

    const midRingGeo = new THREE.TorusGeometry(0.92, 0.055, 24, 84);
    const midRingMesh = new THREE.Mesh(midRingGeo, terracottaMat);
    midRingMesh.castShadow = !isSoftwareGl;
    midRingGroup.add(midRingMesh);
    disposables.push(midRingGeo);

    // Part 5: Matte Ivory Ceramic Inner Bezel Ring
    const innerRingGroup = new THREE.Group();
    kineticCenter.add(innerRingGroup);

    const innerRingGeo = new THREE.TorusGeometry(0.68, 0.036, 20, 72);
    const innerRingMesh = new THREE.Mesh(innerRingGeo, ceramicMat);
    innerRingGroup.add(innerRingMesh);
    disposables.push(innerRingGeo);

    // Part 6: Compound Architectural Monolith Core (Obsidian Spine + Extruded Octagonal Housing)
    const coreGroup = new THREE.Group();
    kineticCenter.add(coreGroup);

    const octShape = new THREE.Shape();
    const octR = 0.24;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const px = Math.cos(a) * octR;
      const py = Math.sin(a) * octR;
      if (i === 0) octShape.moveTo(px, py);
      else octShape.lineTo(px, py);
    }
    octShape.closePath();

    const monolithGeo = new THREE.ExtrudeGeometry(octShape, {
      depth: 0.64,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    monolithGeo.center();
    const monolithMesh = new THREE.Mesh(monolithGeo, obsidianMat);
    monolithMesh.rotation.x = Math.PI / 2;
    monolithMesh.castShadow = !isSoftwareGl;
    coreGroup.add(monolithMesh);
    disposables.push(monolithGeo);

    // Part 7: Optical Crystal Shell Surrounding Core + Top/Bottom Machined Brass Finials
    const crystalGeo = new THREE.OctahedronGeometry(0.46, 0);
    const crystalMesh = new THREE.Mesh(crystalGeo, prismCoreMat);
    crystalMesh.scale.set(0.95, 1.32, 0.95);
    crystalMesh.renderOrder = 2;
    coreGroup.add(crystalMesh);
    disposables.push(crystalGeo);

    const finialProfile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.08, 0),
      new THREE.Vector2(0.055, 0.08),
      new THREE.Vector2(0.02, 0.24),
      new THREE.Vector2(0, 0.28),
    ];
    const finialGeo = new THREE.LatheGeometry(finialProfile, 24);
    const topFinial = new THREE.Mesh(finialGeo, goldMat);
    topFinial.position.y = 0.56;
    const bottomFinial = new THREE.Mesh(finialGeo, goldMat);
    bottomFinial.rotation.x = Math.PI;
    bottomFinial.position.y = -0.56;
    coreGroup.add(topFinial, bottomFinial);
    disposables.push(finialGeo);

    // Part 8: 4 Orbiting Discipline Satellites (Frontend, Design, Barista, Rhythm)
    const satellitesGroup = new THREE.Group();
    kineticCenter.add(satellitesGroup);

    const satConfigs = [
      { angle: 0, mat: goldMat, geo: new THREE.BoxGeometry(0.11, 0.11, 0.11) },
      { angle: Math.PI / 2, mat: terracottaMat, geo: new THREE.OctahedronGeometry(0.085, 0) },
      { angle: Math.PI, mat: ceramicMat, geo: new THREE.CylinderGeometry(0.065, 0.065, 0.12, 18) },
      { angle: (Math.PI * 3) / 2, mat: goldMat, geo: new THREE.TorusGeometry(0.075, 0.025, 12, 24) },
    ];
    const satMeshes: THREE.Mesh[] = [];
    satConfigs.forEach((cfg) => {
      const m = new THREE.Mesh(cfg.geo, cfg.mat);
      m.position.set(Math.cos(cfg.angle) * 1.46, 0, Math.sin(cfg.angle) * 1.46);
      satellitesGroup.add(m);
      satMeshes.push(m);
      disposables.push(cfg.geo);
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    sceneRefs.current = { scene, camera, controls, plinthMat, ceramicMat };

    // Animation loop (paced with afterDraw on software WebGL)
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let explodeMix = 0;
    let scrollYaw = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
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

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Smoothly couple page scroll into 3D sculpture orientation
      const targetScrollYaw = (window.scrollY || 0) * 0.0022;
      scrollYaw = THREE.MathUtils.damp(scrollYaw, targetScrollYaw, 6, delta);

      const spinRate = autoSpinRef.current ? 1 : 0;
      outerGimbalGroup.rotation.y += delta * 0.24 * spinRate;
      outerGimbalGroup.rotation.x = Math.sin(elapsed * 0.45) * 0.16 + scrollYaw * 0.22;

      midRingGroup.rotation.x += delta * 0.36 * spinRate;
      midRingGroup.rotation.y = scrollYaw * 0.55;

      innerRingGroup.rotation.z += delta * 0.42 * spinRate;
      innerRingGroup.rotation.y = -scrollYaw * 0.35;

      coreGroup.rotation.y = elapsed * 0.28 * spinRate + scrollYaw;
      satellitesGroup.rotation.y = -elapsed * 0.32 * spinRate - scrollYaw * 0.5;
      satellitesGroup.position.y = Math.sin(elapsed * 1.4) * 0.06;
      satMeshes.forEach((m, idx) => {
        m.rotation.x += delta * (0.6 + idx * 0.15);
        m.rotation.y += delta * (0.45 + idx * 0.1);
      });

      // Smooth Exploded-View Layer Separation
      const explodeTarget = explodedRef.current ? 1 : 0;
      explodeMix = THREE.MathUtils.damp(explodeMix, explodeTarget, 6.5, delta);

      kineticCenter.position.y = 1.62 + explodeMix * 0.38;
      outerGimbalGroup.position.z = explodeMix * 0.55;
      midRingGroup.position.z = -explodeMix * 0.45;
      innerRingGroup.position.y = explodeMix * 0.34;
      crystalMesh.scale.set(
        0.95 + explodeMix * 0.25,
        1.32 + explodeMix * 0.35,
        0.95 + explodeMix * 0.25
      );
      topFinial.position.y = 0.56 + explodeMix * 0.48;
      bottomFinial.position.y = -0.56 - explodeMix * 0.48;
      satMeshes.forEach((m, idx) => {
        const theta = (idx / satMeshes.length) * Math.PI * 2;
        const radius = 1.46 + explodeMix * 0.45;
        m.position.x = Math.cos(theta) * radius;
        m.position.z = Math.sin(theta) * radius;
      });

      // Smooth Camera Preset Transition (yields on OrbitControls 'start')
      if (presetTransitionRef.current.active) {
        const spec = CAMERA_PRESETS[presetTransitionRef.current.preset];
        _camGoal.set(...spec.pos);
        _targetGoal.set(...spec.target);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoal.x, 6, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoal.y, 6, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoal.z, 6, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetGoal.x, 6, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetGoal.y, 6, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetGoal.z, 6, delta);
        if (camera.position.distanceTo(_camGoal) < 0.015) {
          presetTransitionRef.current.active = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onUserControlStart);
      controls.dispose();
      disposables.forEach((dItem) => dItem.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRefs.current = null;
    };
  }, []);

  const selectPreset = (preset: CameraPreset) => {
    setActivePreset(preset);
    presetTransitionRef.current = { active: true, preset };
  };

  return (
    <div className="rounded-sm border border-[#DED6C8] dark:border-[#DED6C8]/20 bg-[#FAF8F3] dark:bg-[#2C3028] overflow-hidden shadow-[0_20px_48px_-24px_rgba(37,40,33,0.22)] dark:shadow-[0_24px_52px_-24px_rgba(0,0,0,0.55)]">
      {/* Header Caption Bar */}
      <div className="px-5 sm:px-7 py-4 border-b border-[#DED6C8] dark:border-[#DED6C8]/15 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="font-mono text-[11px] text-[#A65B43] dark:text-[#D47E63]">
            3D Studio Sculpture · Scroll &amp; Drag Interactive
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#252821] dark:text-[#FAF8F3] leading-tight">
            The Studio &amp; Craft Astrolabe
          </h3>
        </div>
        <div className="text-xs font-mono text-[#5B5F52] dark:text-[#CFC7B8]">
          Drag to orbit · Scroll page to rotate
        </div>
      </div>

      {/* 3D WebGL Viewport Container */}
      <div className="relative h-[380px] sm:h-[460px] w-full bg-[#F5EFE4] dark:bg-[#252821]">
        {webglUnavailable ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-2">
            <span className="font-mono text-xs text-[#A65B43] dark:text-[#D47E63]">
              3D Studio Preview
            </span>
            <p className="font-display text-2xl font-bold text-[#252821] dark:text-[#FAF8F3]">
              Four-Discipline Kinetic Astrolabe
            </p>
            <p className="text-xs text-[#5B5F52] dark:text-[#A8A295] max-w-md">
              Hardware 3D canvas could not initialize on this device. All portfolio transitions
              remain active.
            </p>
          </div>
        ) : (
          <div
            ref={mountRef}
            className="w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
            aria-label="Interactive 3D studio sculpture representing engineering, graphic design, hospitality, and rhythm"
          />
        )}

        {/* Unified Collapsible Bottom Control Dock (Zero Viewport Occlusion, Solid Opaque Surface) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center px-3 z-10">
          <button
            type="button"
            onClick={() => setHudCollapsed((prev) => !prev)}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 mb-1.5 rounded-[2px] border border-[#DED6C8] dark:border-[#383D32] bg-[#FAF8F3] dark:bg-[#23261F] text-[11px] font-mono text-[#5B5F52] dark:text-[#CFC7B8] hover:text-[#A65B43] dark:hover:text-[#D47E63] transition-colors cursor-pointer"
          >
            {hudCollapsed ? (
              <>
                <ChevronUp className="w-3 h-3" aria-hidden="true" />
                <span>Show 3D Controls</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3 h-3" aria-hidden="true" />
                <span>Hide Controls</span>
              </>
            )}
          </button>

          {!hudCollapsed && (
            <div className="pointer-events-auto max-w-[94vw] flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 rounded-sm border border-[#DED6C8] dark:border-[#383D32] bg-[#FAF8F3] dark:bg-[#23261F] shadow-[0_12px_28px_-14px_rgba(37,40,33,0.35)]">
              {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((key) => {
                const active = activePreset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => selectPreset(key)}
                    className={`px-3 py-1.5 min-h-[34px] text-[11px] font-mono rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#A65B43] text-[#FAF8F3]'
                        : 'text-[#5B5F52] dark:text-[#CFC7B8] hover:text-[#252821] dark:hover:text-[#FAF8F3] hover:bg-[#F3EBDD] dark:hover:bg-[#181A15]'
                    }`}
                  >
                    {CAMERA_PRESETS[key].label}
                  </button>
                );
              })}

              <span
                className="hidden sm:inline-block w-px h-5 bg-[#DED6C8] dark:bg-[#383D32]"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => setExploded((prev) => !prev)}
                aria-pressed={exploded}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-[11px] font-mono rounded-[2px] border transition-colors cursor-pointer whitespace-nowrap ${
                  exploded
                    ? 'bg-[#252821] dark:bg-[#C5A46D] text-[#FAF8F3] dark:text-[#181A15] border-[#252821] dark:border-[#C5A46D]'
                    : 'border-[#DED6C8] dark:border-[#383D32] text-[#252821] dark:text-[#FAF8F3] hover:border-[#A65B43] dark:hover:border-[#D47E63]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{exploded ? 'Assemble' : 'Explode 3D'}</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoSpin((prev) => !prev)}
                aria-pressed={autoSpin}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-[11px] font-mono rounded-[2px] border border-[#DED6C8] dark:border-[#383D32] text-[#252821] dark:text-[#FAF8F3] hover:border-[#A65B43] dark:hover:border-[#D47E63] transition-colors cursor-pointer whitespace-nowrap"
              >
                {autoSpin ? (
                  <>
                    <Pause className="w-3 h-3" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" aria-hidden="true" />
                    <span>Spin</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setExploded(false);
                  setAutoSpin(true);
                  selectPreset('balanced');
                }}
                aria-label="Reset 3D sculpture view"
                className="inline-flex items-center justify-center w-[34px] h-[34px] rounded-[2px] border border-[#DED6C8] dark:border-[#383D32] text-[#5B5F52] dark:text-[#CFC7B8] hover:text-[#A65B43] dark:hover:text-[#D47E63] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
