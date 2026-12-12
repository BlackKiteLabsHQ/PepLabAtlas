import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { BODY_SYSTEM_META } from '../data/peptides';
import { useTheme, type ThemeMode } from '../hooks/useTheme';
import type { BodySystemId, PeptideCompound } from '../types/peptide';

export type LabViewMode = 'molecule' | 'bodymap' | 'timeline';

interface LabViewport3DProps {
  compound: PeptideCompound;
  mode: LabViewMode;
  exploded: boolean;
  cameraResetSignal: number;
  onWebGLUnavailable: () => void;
}

const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createDialTexture(anisotropy: number, theme: ThemeMode): THREE.CanvasTexture {
  const isDark = theme === 'dark';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = isDark ? '#0B101B' : '#FFFFFF';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = isDark ? '#1E293B' : '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(256, 256, 224, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#0E7490';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(256, 256, 168, 0, Math.PI * 2);
    ctx.stroke();

    for (let h = 0; h < 24; h++) {
      const ang = (h / 24) * Math.PI * 2 - Math.PI / 2;
      const r1 = h % 6 === 0 ? 196 : 210;
      const r2 = 224;
      ctx.strokeStyle =
        h % 6 === 0
          ? isDark
            ? '#06B6D4'
            : '#0E7490'
          : isDark
            ? '#334155'
            : '#94A3B8';
      ctx.lineWidth = h % 6 === 0 ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(256 + Math.cos(ang) * r1, 256 + Math.sin(ang) * r1);
      ctx.lineTo(256 + Math.cos(ang) * r2, 256 + Math.sin(ang) * r2);
      ctx.stroke();
    }

    ctx.fillStyle = isDark ? '#94A3B8' : '#0F172A';
    ctx.font = '600 18px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const labels = ['00:00', '06:00', '12:00', '18:00'];
    labels.forEach((lbl, idx) => {
      const ang = (idx / 4) * Math.PI * 2 - Math.PI / 2;
      ctx.fillText(lbl, 256 + Math.cos(ang) * 140, 256 + Math.sin(ang) * 140);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function createShadowPlaneTexture(theme: ThemeMode): THREE.CanvasTexture {
  const isDark = theme === 'dark';
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    if (isDark) {
      grad.addColorStop(0, 'rgba(6, 182, 212, 0.24)');
      grad.addColorStop(0.45, 'rgba(2, 6, 23, 0.45)');
      grad.addColorStop(1, 'rgba(7, 9, 14, 0)');
    } else {
      grad.addColorStop(0, 'rgba(14, 116, 144, 0.16)');
      grad.addColorStop(0.45, 'rgba(15, 23, 42, 0.12)');
      grad.addColorStop(1, 'rgba(241, 245, 249, 0)');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function disposeGroup(group: THREE.Group) {
  group.traverse((child) => {
    if (child instanceof THREE.Mesh || child instanceof THREE.Line || child instanceof THREE.Points) {
      child.geometry?.dispose();
      const mat = child.material;
      if (Array.isArray(mat)) {
        mat.forEach((m) => {
          if ('map' in m && m.map) (m.map as THREE.Texture).dispose();
          m.dispose();
        });
      } else if (mat) {
        if ('map' in mat && mat.map) (mat.map as THREE.Texture).dispose();
        mat.dispose();
      }
    }
  });
  group.clear();
}

function buildMoleculeScene(
  root: THREE.Group,
  compound: PeptideCompound,
  theme: ThemeMode
): { motifGroups: THREE.Group[] } {
  const motifGroups: THREE.Group[] = [];
  const totalResidues = Math.max(12, Math.min(44, compound.aminoAcidCount));
  const turns = compound.structureProfile.backboneTurns;
  const radius = compound.structureProfile.loopRadius;
  const heightSpan = 4.2;

  const allPoints: THREE.Vector3[] = [];
  for (let i = 0; i <= 72; i++) {
    const t = i / 72;
    const angle = t * turns * Math.PI * 2;
    const radialMod = radius * (0.85 + 0.2 * Math.sin(t * Math.PI * 2));
    const x = Math.cos(angle) * radialMod;
    const z = Math.sin(angle) * radialMod;
    const y = (t - 0.5) * heightSpan + Math.sin(t * Math.PI * 3) * 0.22;
    allPoints.push(new THREE.Vector3(x, y, z));
  }

  const segments = Math.max(1, compound.structureProfile.motifSegments.length);
  const chunk = Math.floor(allPoints.length / segments);

  for (let s = 0; s < segments; s++) {
    const segMeta = compound.structureProfile.motifSegments[s];
    const startIdx = Math.max(0, s * chunk - (s > 0 ? 1 : 0));
    const endIdx = s === segments - 1 ? allPoints.length : (s + 1) * chunk + 1;
    const slicePts = allPoints.slice(startIdx, endIdx);

    const motifGroup = new THREE.Group();
    motifGroup.userData.baseOffset = new THREE.Vector3(
      (s - (segments - 1) / 2) * 0.9,
      (s - (segments - 1) / 2) * 0.35,
      0
    );

    if (slicePts.length >= 2) {
      const curve = new THREE.CatmullRomCurve3(slicePts);
      const tubeGeo = new THREE.TubeGeometry(curve, 44, 0.11, 14, false);
      const tubeMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(segMeta.colorHex),
        metalness: 0.25,
        roughness: 0.28,
        clearcoat: 0.7,
        clearcoatRoughness: 0.2,
      });
      const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
      tubeMesh.castShadow = true;
      tubeMesh.receiveShadow = true;
      motifGroup.add(tubeMesh);

      // Anchor collar rings at motif ends
      const collarGeo = new THREE.TorusGeometry(0.18, 0.035, 12, 24);
      const collarMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.85,
        roughness: 0.2,
      });
      const startCollar = new THREE.Mesh(collarGeo, collarMat);
      startCollar.position.copy(slicePts[0]);
      motifGroup.add(startCollar);
    }

    root.add(motifGroup);
    motifGroups.push(motifGroup);
  }

  // Instanced amino-acid side-chain spheres along the backbone
  const sideChainGeo = new THREE.SphereGeometry(0.14, 18, 14);
  const sideChainMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.42,
    metalness: 0.15,
  });
  const instancedResidues = new THREE.InstancedMesh(sideChainGeo, sideChainMat, totalResidues);
  const fullCurve = new THREE.CatmullRomCurve3(allPoints);
  const palette = [0x06b6d4, 0x38bdf8, 0x10b981, 0xf59e0b, 0x94a3b8];

  for (let i = 0; i < totalResidues; i++) {
    const t = i / (totalResidues - 1);
    fullCurve.getPointAt(t, _vec3A);
    const outAngle = t * turns * Math.PI * 2 + 0.6;
    _vec3B.set(Math.cos(outAngle) * 0.34, 0, Math.sin(outAngle) * 0.34);
    _dummy.position.copy(_vec3A).add(_vec3B);
    const s = 0.85 + ((i * 7) % 5) * 0.08;
    _dummy.scale.setScalar(s);
    _dummy.updateMatrix();
    instancedResidues.setMatrixAt(i, _dummy.matrix);
    _color.setHex(palette[i % palette.length]);
    instancedResidues.setColorAt(i, _color);
  }
  instancedResidues.instanceMatrix.needsUpdate = true;
  if (instancedResidues.instanceColor) instancedResidues.instanceColor.needsUpdate = true;
  instancedResidues.computeBoundingSphere();
  instancedResidues.castShadow = true;
  root.add(instancedResidues);

  // Calibrated pedestal base ring (sits at y = -2.4)
  const baseGeo = new THREE.CylinderGeometry(1.9, 2.1, 0.12, 48);
  const baseMat = new THREE.MeshStandardMaterial({
    color: theme === 'dark' ? 0x0f172a : 0x475569,
    metalness: 0.75,
    roughness: 0.3,
  });
  const baseDisc = new THREE.Mesh(baseGeo, baseMat);
  baseDisc.position.y = -2.45;
  baseDisc.receiveShadow = true;
  root.add(baseDisc);

  return { motifGroups };
}

function buildBodyMapScene(
  root: THREE.Group,
  compound: PeptideCompound,
  theme: ThemeMode
): { motifGroups: THREE.Group[] } {
  const activeSet = new Set<BodySystemId>(compound.targetSystems);
  const motifGroups: THREE.Group[] = [];

  // Procedural anatomical torso silhouette via LatheGeometry (grounded at y = -2.4)
  const silhouettePoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.85, 0.0),
    new THREE.Vector2(0.75, 0.8),
    new THREE.Vector2(0.68, 1.7),
    new THREE.Vector2(0.98, 2.7),
    new THREE.Vector2(1.08, 3.3),
    new THREE.Vector2(0.45, 3.65),
    new THREE.Vector2(0.32, 4.05),
    new THREE.Vector2(0.52, 4.45),
    new THREE.Vector2(0.44, 4.85),
    new THREE.Vector2(0.0, 4.98),
  ];
  const torsoGeo = new THREE.LatheGeometry(silhouettePoints, 36);
  const torsoMat = new THREE.MeshPhysicalMaterial({
    color: theme === 'dark' ? 0x1e293b : 0x64748b,
    metalness: 0.1,
    roughness: 0.55,
    transparent: true,
    opacity: theme === 'dark' ? 0.28 : 0.22,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const torsoMesh = new THREE.Mesh(torsoGeo, torsoMat);
  torsoMesh.position.y = -2.45;
  root.add(torsoMesh);

  // Spine wireframe reference column
  const spineGeo = new THREE.CylinderGeometry(0.06, 0.08, 4.1, 12);
  const spineMat = new THREE.MeshStandardMaterial({
    color: theme === 'dark' ? 0x334155 : 0x475569,
    metalness: 0.6,
    roughness: 0.35,
  });
  const spineMesh = new THREE.Mesh(spineGeo, spineMat);
  spineMesh.position.set(0, -0.35, -0.2);
  root.add(spineMesh);

  // Target body-system organ nodes
  const systemPositions: Record<BodySystemId, [number, number, number]> = {
    hypothalamus_cns: [0, 2.1, 0.08],
    endocrine_pituitary: [0, 1.82, 0.18],
    vascular_endothelium: [-0.36, 0.8, 0.32],
    gi_pancreas: [0.15, -0.15, 0.25],
    musculoskeletal: [0.78, 0.45, 0.0],
  };

  (Object.keys(systemPositions) as BodySystemId[]).forEach((sysId, idx) => {
    const isActive = activeSet.has(sysId);
    const meta = BODY_SYSTEM_META[sysId];
    const [px, py, pz] = systemPositions[sysId];

    const nodeGroup = new THREE.Group();
    nodeGroup.position.set(px, py, pz);
    nodeGroup.userData.baseOffset = new THREE.Vector3(px * 0.45, 0, pz * 0.45);

    const coreGeo = new THREE.SphereGeometry(isActive ? 0.26 : 0.16, 24, 18);
    const coreMat = new THREE.MeshStandardMaterial({
      color: isActive ? new THREE.Color(meta.colorHex) : new THREE.Color(0x334155),
      emissive: isActive ? new THREE.Color(meta.colorHex) : new THREE.Color(0x000000),
      emissiveIntensity: isActive ? 0.55 : 0,
      roughness: 0.25,
      metalness: 0.2,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.castShadow = true;
    nodeGroup.add(coreMesh);

    if (isActive) {
      const ringGeo = new THREE.TorusGeometry(0.38, 0.025, 12, 32);
      const ringMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(meta.colorHex),
        metalness: 0.8,
        roughness: 0.2,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2 + idx * 0.25;
      nodeGroup.add(ringMesh);

      // Signaling arc from spine to target node
      const arcCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-px, 0, -pz - 0.2),
        new THREE.Vector3(-px * 0.35, 0.15, 0.25),
        new THREE.Vector3(0, 0, 0),
      ]);
      const arcGeo = new THREE.TubeGeometry(arcCurve, 20, 0.025, 8, false);
      const arcMesh = new THREE.Mesh(arcGeo, ringMat);
      nodeGroup.add(arcMesh);
    }

    root.add(nodeGroup);
    motifGroups.push(nodeGroup);
  });

  return { motifGroups };
}

function buildTimelineScene(
  root: THREE.Group,
  compound: PeptideCompound,
  anisotropy: number,
  theme: ThemeMode
): { motifGroups: THREE.Group[] } {
  const motifGroups: THREE.Group[] = [];

  // Calibrated 24-hour chronobiology dial disc
  const dialGeo = new THREE.CylinderGeometry(2.3, 2.35, 0.12, 64);
  const dialTex = createDialTexture(anisotropy, theme);
  const dialMat = new THREE.MeshStandardMaterial({
    map: dialTex,
    roughness: 0.45,
    metalness: theme === 'dark' ? 0.3 : 0.1,
  });
  const dialMesh = new THREE.Mesh(dialGeo, dialMat);
  dialMesh.position.y = -0.8;
  dialMesh.receiveShadow = true;
  root.add(dialMesh);

  // Outer orbital track
  const trackGeo = new THREE.TorusGeometry(2.05, 0.04, 16, 72);
  const trackMat = new THREE.MeshStandardMaterial({
    color: theme === 'dark' ? 0x06b6d4 : 0x0e7490,
    metalness: 0.75,
    roughness: 0.25,
  });
  const trackMesh = new THREE.Mesh(trackGeo, trackMat);
  trackMesh.rotation.x = Math.PI / 2;
  trackMesh.position.y = -0.68;
  root.add(trackMesh);

  // Central chronobiology core pillar
  const coreGeo = new THREE.CylinderGeometry(0.28, 0.38, 1.35, 24);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: theme === 'dark' ? 0x0f172a : 0x334155,
    metalness: 0.8,
    roughness: 0.2,
    clearcoat: 0.8,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.position.y = -0.1;
  coreMesh.castShadow = true;
  root.add(coreMesh);

  const focusColors: Record<string, number> = {
    hydration: 0x06b6d4,
    protein: 0x10b981,
    fiber: 0x38bdf8,
    gi_rest: 0xf59e0b,
  };

  const windows = compound.nutritionGuidance.timelineWindows;
  windows.forEach((win, idx) => {
    const [hh] = win.hourLabel.split(':').map(Number);
    const hourAngle = ((hh % 24) / 24) * Math.PI * 2 - Math.PI / 2;
    const rx = Math.cos(hourAngle) * 1.85;
    const rz = Math.sin(hourAngle) * 1.85;
    const towerH = 0.65 + (idx % 3) * 0.28;

    const beaconGroup = new THREE.Group();
    beaconGroup.position.set(rx, -0.72, rz);
    beaconGroup.userData.baseOffset = new THREE.Vector3(Math.cos(hourAngle) * 0.35, 0.25, Math.sin(hourAngle) * 0.35);

    const stemGeo = new THREE.CylinderGeometry(0.04, 0.06, towerH, 12);
    const colHex = focusColors[win.focus] ?? 0x06b6d4;
    const beaconMat = new THREE.MeshStandardMaterial({
      color: colHex,
      emissive: colHex,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.4,
    });
    const stemMesh = new THREE.Mesh(stemGeo, beaconMat);
    stemMesh.position.y = towerH / 2;
    stemMesh.castShadow = true;
    beaconGroup.add(stemMesh);

    const orbGeo = new THREE.SphereGeometry(0.18, 20, 16);
    const orbMesh = new THREE.Mesh(orbGeo, beaconMat);
    orbMesh.position.y = towerH + 0.14;
    orbMesh.castShadow = true;
    beaconGroup.add(orbMesh);

    root.add(beaconGroup);
    motifGroups.push(beaconGroup);
  });

  return { motifGroups };
}

export const LabViewport3D: React.FC<LabViewport3DProps> = ({
  compound,
  mode,
  exploded,
  cameraResetSignal,
  onWebGLUnavailable,
}) => {
  const { theme } = useTheme();
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const stateRef = useRef({
    exploded,
    mode,
    compound,
    theme,
    targetCamPos: new THREE.Vector3(0, 1.4, 6.2),
    targetLookAt: new THREE.Vector3(0, 0, 0),
    cameraTransitionActive: false,
    motifGroups: [] as THREE.Group[],
    explodeProgress: 0,
    rebuildScene: () => {},
    syncThemeAppearance: (_t: ThemeMode) => {},
    requestRender: () => {},
    resetCamera: () => {},
  });

  stateRef.current.exploded = exploded;
  stateRef.current.mode = mode;
  stateRef.current.compound = compound;
  stateRef.current.theme = theme;

  // Initialize WebGLRenderer & Three.js scene once
  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebGLUnavailable();
      return;
    }

    const width = mount.clientWidth || 800;
    const height = mount.clientHeight || 520;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    mount.appendChild(renderer.domElement);

    const initialDark = stateRef.current.theme === 'dark';
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(initialDark ? 0x07090e : 0xf1f5f9);
    scene.fog = new THREE.FogExp2(initialDark ? 0x07090e : 0xf1f5f9, initialDark ? 0.045 : 0.028);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 6.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.8;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.82;

    // 3-point laboratory lighting rig
    const hemiLight = new THREE.HemisphereLight(
      initialDark ? 0x38bdf8 : 0xe0f2fe,
      initialDark ? 0x0f172a : 0xcbd5e1,
      initialDark ? 0.65 : 0.9
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.85);
    keyLight.position.set(4.5, 6.5, 5.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 25;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x06b6d4, initialDark ? 1.15 : 0.75);
    rimLight.position.set(-4.5, 3.0, -5.0);
    scene.add(rimLight);

    // Contact shadow grounding plane
    let shadowTex = createShadowPlaneTexture(stateRef.current.theme);
    const shadowPlaneGeo = new THREE.PlaneGeometry(7.2, 7.2);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.52;
    scene.add(shadowPlane);

    const darkGridHelper = new THREE.GridHelper(12, 24, 0x1e293b, 0x0f172a);
    darkGridHelper.position.y = -2.54;
    darkGridHelper.visible = initialDark;
    scene.add(darkGridHelper);

    const lightGridHelper = new THREE.GridHelper(12, 24, 0x94a3b8, 0xcbd5e1);
    lightGridHelper.position.y = -2.54;
    lightGridHelper.visible = !initialDark;
    scene.add(lightGridHelper);

    const subjectRoot = new THREE.Group();
    scene.add(subjectRoot);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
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

    const requestRender = () => {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        renderDirty = false;
        const delta = Math.min(clock.getDelta(), 0.1);
        const s = stateRef.current;

        let needsMoreFrames = false;

        // Smooth explode interpolation
        const targetExplode = s.exploded ? 1 : 0;
        if (Math.abs(s.explodeProgress - targetExplode) > 0.002) {
          s.explodeProgress = THREE.MathUtils.damp(s.explodeProgress, targetExplode, 7, delta);
          needsMoreFrames = true;
        } else {
          s.explodeProgress = targetExplode;
        }

        s.motifGroups.forEach((grp) => {
          const baseOffset = grp.userData.baseOffset as THREE.Vector3 | undefined;
          if (baseOffset) {
            if (s.mode === 'bodymap') {
              // Bodymap nodes start at their organ coordinates; explode pushes radially outward
              if (!grp.userData.originPos) {
                grp.userData.originPos = grp.position.clone();
              }
              const orig = grp.userData.originPos as THREE.Vector3;
              grp.position.copy(orig).addScaledVector(baseOffset, s.explodeProgress);
            } else if (s.mode === 'molecule') {
              grp.position.copy(baseOffset).multiplyScalar(s.explodeProgress);
            } else {
              if (!grp.userData.originPos) {
                grp.userData.originPos = grp.position.clone();
              }
              const orig = grp.userData.originPos as THREE.Vector3;
              grp.position.copy(orig).addScaledVector(baseOffset, s.explodeProgress * 0.6);
            }
          }
        });

        // Smooth camera transition
        if (s.cameraTransitionActive) {
          camera.position.lerp(s.targetCamPos, 1 - Math.exp(-6 * delta));
          controls.target.lerp(s.targetLookAt, 1 - Math.exp(-6 * delta));
          if (
            camera.position.distanceTo(s.targetCamPos) < 0.03 &&
            controls.target.distanceTo(s.targetLookAt) < 0.03
          ) {
            camera.position.copy(s.targetCamPos);
            controls.target.copy(s.targetLookAt);
            s.cameraTransitionActive = false;
          } else {
            needsMoreFrames = true;
          }
        }

        const dampingChanged = controls.update();
        if (dampingChanged && !isSoftwareGl) {
          needsMoreFrames = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames) {
            requestRender();
          }
        };
        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    };

    const rebuildScene = () => {
      disposeGroup(subjectRoot);
      const { compound: activeCompound, mode: activeMode, theme: activeTheme } = stateRef.current;
      let result: { motifGroups: THREE.Group[] };
      if (activeMode === 'molecule') {
        result = buildMoleculeScene(subjectRoot, activeCompound, activeTheme);
        stateRef.current.targetCamPos.set(0, 0.9, 6.2);
        stateRef.current.targetLookAt.set(0, 0, 0);
      } else if (activeMode === 'bodymap') {
        result = buildBodyMapScene(subjectRoot, activeCompound, activeTheme);
        stateRef.current.targetCamPos.set(0, 0.7, 6.6);
        stateRef.current.targetLookAt.set(0, 0.2, 0);
      } else {
        result = buildTimelineScene(subjectRoot, activeCompound, maxAniso, activeTheme);
        stateRef.current.targetCamPos.set(0, 3.3, 5.4);
        stateRef.current.targetLookAt.set(0, -0.4, 0);
      }
      stateRef.current.motifGroups = result.motifGroups;
      stateRef.current.cameraTransitionActive = true;
      requestRender();
    };

    const syncThemeAppearance = (nextTheme: ThemeMode) => {
      const isDark = nextTheme === 'dark';
      scene.background = new THREE.Color(isDark ? 0x07090e : 0xf1f5f9);
      scene.fog = new THREE.FogExp2(isDark ? 0x07090e : 0xf1f5f9, isDark ? 0.045 : 0.028);
      hemiLight.color.setHex(isDark ? 0x38bdf8 : 0xe0f2fe);
      hemiLight.groundColor.setHex(isDark ? 0x0f172a : 0xcbd5e1);
      hemiLight.intensity = isDark ? 0.65 : 0.9;
      rimLight.intensity = isDark ? 1.15 : 0.75;
      darkGridHelper.visible = isDark;
      lightGridHelper.visible = !isDark;

      const nextShadowTex = createShadowPlaneTexture(nextTheme);
      shadowPlaneMat.map = nextShadowTex;
      shadowPlaneMat.needsUpdate = true;
      shadowTex.dispose();
      shadowTex = nextShadowTex;
    };

    stateRef.current.rebuildScene = rebuildScene;
    stateRef.current.syncThemeAppearance = syncThemeAppearance;
    stateRef.current.requestRender = requestRender;
    stateRef.current.resetCamera = () => {
      stateRef.current.cameraTransitionActive = true;
      requestRender();
    };

    const onControlsStart = () => {
      stateRef.current.cameraTransitionActive = false;
    };
    const onControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 800;
      const h = mount.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);

    rebuildScene();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposeGroup(subjectRoot);
      darkGridHelper.geometry.dispose();
      (darkGridHelper.material as THREE.Material).dispose();
      lightGridHelper.geometry.dispose();
      (lightGridHelper.material as THREE.Material).dispose();
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      shadowTex.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLUnavailable]);

  // Rebuild scene when compound, mode, or theme changes
  useEffect(() => {
    stateRef.current.syncThemeAppearance(theme);
    stateRef.current.rebuildScene();
  }, [compound, mode, theme]);

  // Trigger smooth transition when exploded changes
  useEffect(() => {
    stateRef.current.requestRender();
  }, [exploded]);

  // Reset camera on signal
  useEffect(() => {
    if (cameraResetSignal > 0) {
      stateRef.current.resetCamera();
    }
  }, [cameraResetSignal]);

  return (
    <div className="relative w-full h-full">
      <div
        ref={canvasMountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D ${mode} view for ${compound.name}`}
      />
      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100/90 dark:bg-[#07090E]/90 text-sm text-slate-600 dark:text-[#94A3B8]">
          WebGL rendering context paused — restoring viewport...
        </div>
      )}
    </div>
  );
};
