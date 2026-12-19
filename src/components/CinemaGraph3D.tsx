import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import {
  forceSimulation,
  forceLink,
  forceManyBody,
  forceX,
  forceY,
  forceZ,
  forceCollide,
} from 'd3-force-3d';
import {
  GENRES,
  MOVIES,
  MOVIE_EDGES,
  PEOPLE,
  GenreId,
  MovieNodeData,
  PersonNodeData,
} from '../data/chatGraph';

export type FocusFilter =
  | 'all'
  | 'rabia'
  | 'rudra'
  | 'cameos'
  | GenreId;

interface CinemaGraph3DProps {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onHover: (id: string | null) => void;
  focusFilter: FocusFilter;
  resetTrigger: number;
}

type SimNode =
  | {
      kind: 'person';
      id: string;
      data: PersonNodeData;
      x: number;
      y: number;
      z: number;
      fx?: number;
      fy?: number;
      fz?: number;
    }
  | {
      kind: 'movie';
      id: string;
      data: MovieNodeData;
      x: number;
      y: number;
      z: number;
    };

interface SimLink {
  source: SimNode | string;
  target: SimNode | string;
  kind: 'speaker' | 'tangent';
}

function getOverviewPos(aspect: number): THREE.Vector3 {
  if (aspect < 1) {
    const z = Math.min(860, 465 / Math.max(aspect, 0.48));
    return new THREE.Vector3(0, 26, z);
  }
  if (aspect < 1.35) {
    return new THREE.Vector3(0, 22, 445);
  }
  return new THREE.Vector3(0, 20, 390);
}

function createGlowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,0.95)');
  grad.addColorStop(0.25, 'rgba(255,255,255,0.35)');
  grad.addColorStop(0.6, 'rgba(255,255,255,0.06)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export const CinemaGraph3D: React.FC<CinemaGraph3DProps> = ({
  selectedId,
  onSelect,
  onHover,
  focusFilter,
  resetTrigger,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef({ selectedId, focusFilter });
  stateRef.current = { selectedId, focusFilter };

  const callbacksRef = useRef({ onSelect, onHover });
  callbacksRef.current = { onSelect, onHover };

  const cameraFlightRef = useRef<{
    active: boolean;
    targetPos: THREE.Vector3;
    lookAt: THREE.Vector3;
  }>({
    active: false,
    targetPos: new THREE.Vector3(0, 20, 390),
    lookAt: new THREE.Vector3(0, 0, 0),
  });

  const simNodesMapRef = useRef<Map<string, SimNode>>(new Map());

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    const initialAspect = width / Math.max(height, 1);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060607);
    scene.fog = new THREE.FogExp2(0x060607, 0.00105);

    const camera = new THREE.PerspectiveCamera(50, initialAspect, 1, 2000);
    camera.position.copy(getOverviewPos(initialAspect));

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const labelRenderer = new CSS2DRenderer();
    labelRenderer.setSize(width, height);
    labelRenderer.domElement.style.position = 'absolute';
    labelRenderer.domElement.style.top = '0';
    labelRenderer.domElement.style.left = '0';
    labelRenderer.domElement.style.pointerEvents = 'none';
    container.appendChild(labelRenderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.rotateSpeed = 0.65;
    controls.zoomSpeed = 0.9;
    controls.enablePan = true;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };
    controls.minDistance = 45;
    controls.maxDistance = initialAspect < 1 ? 1050 : 720;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.28;

    const onControlStart = () => {
      cameraFlightRef.current.active = false;
      controls.autoRotate = false;
    };
    controls.addEventListener('start', onControlStart);

    // Subtle depth dust
    const dustCount = 280;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 260 + Math.random() * 420;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      dustPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustPoints = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 1.3,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
      })
    );
    scene.add(dustPoints);

    // Genre cluster anchors
    const genreCenterMap = new Map<GenreId, [number, number, number]>();
    const genreAnchors: { id: GenreId; el: HTMLDivElement }[] = [];
    for (const g of GENRES) {
      genreCenterMap.set(g.id, g.center);
      const el = document.createElement('div');
      el.className = 'graph-genre-anchor';
      el.textContent = `// ${g.label}`;
      const obj = new CSS2DObject(el);
      obj.position.set(g.center[0], g.center[1] + 40, g.center[2]);
      scene.add(obj);
      genreAnchors.push({ id: g.id, el });
    }

    // Build simulation nodes
    const simNodes: SimNode[] = [
      ...PEOPLE.map((p) => ({
        kind: 'person' as const,
        id: p.id,
        data: p,
        x: p.position[0],
        y: p.position[1],
        z: p.position[2],
        fx: p.position[0],
        fy: p.position[1],
        fz: p.position[2],
      })),
      ...MOVIES.map((m) => {
        const c = genreCenterMap.get(m.genreId)!;
        return {
          kind: 'movie' as const,
          id: m.id,
          data: m,
          x: c[0] + (Math.random() - 0.5) * 60,
          y: c[1] + (Math.random() - 0.5) * 60,
          z: c[2] + (Math.random() - 0.5) * 60,
        };
      }),
    ];

    const nodeMap = new Map<string, SimNode>();
    simNodes.forEach((n) => nodeMap.set(n.id, n));
    simNodesMapRef.current = nodeMap;

    // Build edges: speaker -> movie AND movie -> movie tangents
    const simLinks: SimLink[] = [];
    for (const m of MOVIES) {
      for (const sp of m.speakers) {
        simLinks.push({ source: sp, target: m.id, kind: 'speaker' });
      }
    }
    for (const e of MOVIE_EDGES) {
      if (nodeMap.has(e.source) && nodeMap.has(e.target)) {
        simLinks.push({ source: e.source, target: e.target, kind: 'tangent' });
      }
    }

    const sim = forceSimulation(simNodes, 3)
      .force(
        'link',
        forceLink(simLinks)
          .id((d: SimNode) => d.id)
          .distance((l: SimLink) => (l.kind === 'speaker' ? 95 : 46))
          .strength((l: SimLink) => (l.kind === 'speaker' ? 0.06 : 0.35))
      )
      .force('charge', forceManyBody().strength(-95))
      .force(
        'x',
        forceX((d: SimNode) =>
          d.kind === 'movie' ? genreCenterMap.get(d.data.genreId)![0] : d.x
        ).strength(0.28)
      )
      .force(
        'y',
        forceY((d: SimNode) =>
          d.kind === 'movie' ? genreCenterMap.get(d.data.genreId)![1] : d.y
        ).strength(0.28)
      )
      .force(
        'z',
        forceZ((d: SimNode) =>
          d.kind === 'movie' ? genreCenterMap.get(d.data.genreId)![2] : d.z
        ).strength(0.28)
      )
      .force('collide', forceCollide(15))
      .stop();

    for (let i = 0; i < 150; i++) sim.tick();

    // Adjacency map
    const adjacency = new Map<string, Set<string>>();
    simNodes.forEach((n) => adjacency.set(n.id, new Set()));
    for (const l of simLinks) {
      const s = (l.source as unknown as SimNode).id;
      const t = (l.target as unknown as SimNode).id;
      adjacency.get(s)?.add(t);
      adjacency.get(t)?.add(s);
    }

    // Create Three.js Meshes + Labels
    const glowTex = createGlowTexture();
    const pickables: THREE.Mesh[] = [];
    const sphereGeo = new THREE.SphereGeometry(1, 24, 24);
    const octaGeo = new THREE.OctahedronGeometry(1, 0);
    const ringGeo = new THREE.RingGeometry(1.48, 1.66, 48);
    const outerRingGeo = new THREE.RingGeometry(2.05, 2.16, 48);

    const nodeVisuals = new Map<
      string,
      {
        node: SimNode;
        group: THREE.Group;
        coreMesh: THREE.Mesh;
        coreMat: THREE.MeshBasicMaterial;
        ringMesh?: THREE.Mesh;
        ringMat?: THREE.MeshBasicMaterial;
        outerRingMesh?: THREE.Mesh;
        outerRingMat?: THREE.MeshBasicMaterial;
        glowSprite: THREE.Sprite;
        glowMat: THREE.SpriteMaterial;
        labelRoot: HTMLDivElement;
        reactionEl: HTMLDivElement;
      }
    >();

    for (const node of simNodes) {
      const group = new THREE.Group();
      group.position.set(node.x, node.y, node.z);

      const isPrimaryPerson = node.kind === 'person' && node.data.role === 'primary';
      const isCameoPerson = node.kind === 'person' && node.data.role === 'cameo';
      const replyCount = node.kind === 'movie' ? node.data.replies.length : 3;

      const baseScale = isPrimaryPerson
        ? 13.5
        : isCameoPerson
        ? 8.2
        : 2.1 + Math.min(replyCount, 4) * 0.4;

      const coreGeo = node.kind === 'person' ? octaGeo : sphereGeo;

      const coreMat = new THREE.MeshBasicMaterial({
        color: isPrimaryPerson ? 0xffffff : isCameoPerson ? 0xd8d8e0 : 0xf2f2f0,
        transparent: true,
        opacity: isCameoPerson ? 0.92 : 0.98,
      });

      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.scale.setScalar(baseScale);
      coreMesh.userData = { nodeId: node.id, baseScale };
      group.add(coreMesh);
      pickables.push(coreMesh);

      const hitMesh = new THREE.Mesh(sphereGeo, new THREE.MeshBasicMaterial({ visible: false }));
      hitMesh.scale.setScalar(Math.max(baseScale * 2.4, 11));
      hitMesh.userData = { nodeId: node.id, baseScale };
      group.add(hitMesh);
      pickables.push(hitMesh);

      let ringMesh: THREE.Mesh | undefined;
      let ringMat: THREE.MeshBasicMaterial | undefined;
      let outerRingMesh: THREE.Mesh | undefined;
      let outerRingMat: THREE.MeshBasicMaterial | undefined;

      if (isPrimaryPerson || isCameoPerson) {
        ringMat = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: isPrimaryPerson ? 0.72 : 0.42,
        });
        ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.scale.setScalar(baseScale);
        ringMesh.rotation.x = Math.PI / 2.6;
        group.add(ringMesh);

        if (isPrimaryPerson) {
          outerRingMat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.34,
          });
          outerRingMesh = new THREE.Mesh(outerRingGeo, outerRingMat);
          outerRingMesh.scale.setScalar(baseScale);
          outerRingMesh.rotation.y = Math.PI / 3;
          outerRingMesh.rotation.x = -Math.PI / 4;
          group.add(outerRingMesh);
        }
      }

      const glowMat = new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xffffff,
        transparent: true,
        opacity: isPrimaryPerson ? 0.92 : isCameoPerson ? 0.62 : 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const glowSprite = new THREE.Sprite(glowMat);
      glowSprite.scale.setScalar(
        baseScale * (isPrimaryPerson ? 8.2 : isCameoPerson ? 7.0 : 4.8)
      );
      group.add(glowSprite);

      // CSS2D Label
      const labelRoot = document.createElement('div');
      labelRoot.className = 'graph-label-root';

      const card = document.createElement('div');
      card.className = 'graph-label-card';

      const titleEl = document.createElement('div');
      titleEl.className = 'graph-label-title';
      if (isPrimaryPerson) titleEl.classList.add('is-primary-person');
      else if (isCameoPerson) titleEl.classList.add('is-cameo-person');

      titleEl.textContent =
        node.kind === 'person'
          ? isCameoPerson
            ? `${node.data.name} · cameo`
            : node.data.name
          : node.data.title;

      const reactionEl = document.createElement('div');
      reactionEl.className = 'graph-label-reaction';
      reactionEl.textContent =
        node.kind === 'person' ? node.data.subtitle : node.data.quickQuote;
      reactionEl.style.display = 'none';

      card.appendChild(titleEl);
      card.appendChild(reactionEl);
      labelRoot.appendChild(card);

      const labelObj = new CSS2DObject(labelRoot);
      labelObj.position.set(0, baseScale + (node.kind === 'person' ? 9 : 4.5), 0);
      group.add(labelObj);

      scene.add(group);
      nodeVisuals.set(node.id, {
        node,
        group,
        coreMesh,
        coreMat,
        ringMesh,
        ringMat,
        outerRingMesh,
        outerRingMat,
        glowSprite,
        glowMat,
        labelRoot,
        reactionEl,
      });
    }

    // Build Edge Lines
    const edgeVisuals: {
      link: SimLink;
      line: THREE.Line;
      mat: THREE.LineBasicMaterial;
    }[] = [];

    for (const link of simLinks) {
      const s = link.source as unknown as SimNode;
      const t = link.target as unknown as SimNode;
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(s.x, s.y, s.z),
        new THREE.Vector3(t.x, t.y, t.z),
      ]);
      const mat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: link.kind === 'speaker' ? 0.08 : 0.16,
        depthWrite: false,
      });
      const line = new THREE.Line(geo, mat);
      scene.add(line);
      edgeVisuals.push({ link, line, mat });
    }

    // Raycasting + Screen-space touch picking for reliable finger taps
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const projVec = new THREE.Vector3();
    let hoveredId: string | null = null;
    let pointerDown = { x: 0, y: 0, isTouch: false };
    const activeTouchIds = new Set<number>();
    let wasMultiTouch = false;

    const pick = (cx: number, cy: number, isTouch = false): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      const relX = cx - rect.left;
      const relY = cy - rect.top;
      pointer.x = (relX / rect.width) * 2 - 1;
      pointer.y = -(relY / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables, false);
      if (hits[0]?.object.userData.nodeId) {
        return hits[0].object.userData.nodeId as string;
      }

      // Generous finger-tap fallback: find nearest visible node within 34px (including its floating label)
      if (isTouch) {
        let bestId: string | null = null;
        let bestDist = 34;
        const { selectedId: selId, focusFilter: filter } = stateRef.current;
        const focusId = hoveredId ?? selId;
        const neighbors = focusId ? adjacency.get(focusId) : undefined;

        for (const [id, vis] of nodeVisuals.entries()) {
          const n = vis.node;
          // Prioritize visible/active nodes when filtering or focusing
          if (focusId && id !== focusId && !neighbors?.has(id)) continue;
          if (!focusId && filter !== 'all' && !matchesFocus(n, filter)) continue;

          projVec.copy(vis.group.position).project(camera);
          if (projVec.z > 1) continue;
          const sx = (projVec.x * 0.5 + 0.5) * rect.width;
          const sy = (-projVec.y * 0.5 + 0.5) * rect.height;

          const dDot = Math.hypot(relX - sx, relY - sy);
          // Account for floating title pill sitting ~16px above the dot
          const dLabel = Math.hypot(relX - sx, relY - (sy - 16));
          const d = Math.min(dDot, dLabel);
          if (d < bestDist) {
            bestDist = d;
            bestId = id;
          }
        }
        return bestId;
      }

      return null;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const id = pick(e.clientX, e.clientY, false);
      if (id !== hoveredId) {
        hoveredId = id;
        renderer.domElement.style.cursor = id ? 'pointer' : 'grab';
        callbacksRef.current.onHover(id);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const isTouch = e.pointerType === 'touch';
      if (isTouch) {
        activeTouchIds.add(e.pointerId);
        if (activeTouchIds.size > 1) wasMultiTouch = true;
      }
      pointerDown = { x: e.clientX, y: e.clientY, isTouch };
    };

    const onPointerUp = (e: PointerEvent) => {
      const isTouch = e.pointerType === 'touch';
      if (isTouch) {
        activeTouchIds.delete(e.pointerId);
        hoveredId = null;
        callbacksRef.current.onHover(null);
        if (wasMultiTouch) {
          if (activeTouchIds.size === 0) wasMultiTouch = false;
          return;
        }
      }
      const threshold = isTouch ? 15 : 6;
      if (Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y) > threshold) return;
      callbacksRef.current.onSelect(pick(e.clientX, e.clientY, isTouch));
    };

    const onPointerCancel = (e: PointerEvent) => {
      activeTouchIds.delete(e.pointerId);
      if (activeTouchIds.size === 0) wasMultiTouch = false;
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerCancel);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      const asp = w / h;
      camera.aspect = asp;
      camera.updateProjectionMatrix();
      controls.maxDistance = asp < 1 ? 1050 : 720;
      renderer.setSize(w, h);
      labelRenderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const matchesFocus = (n: SimNode, filter: FocusFilter): boolean => {
      if (filter === 'all') return true;
      if (n.kind === 'person') {
        if (filter === 'rabia') return n.id === 'rabia';
        if (filter === 'rudra') return n.id === 'rudra';
        if (filter === 'cameos')
          return n.id === 'anshul' || n.id === 'anshul-k' || n.id === 'vinay';
        return false;
      }
      if (filter === 'rabia') return n.data.speakers.includes('rabia');
      if (filter === 'rudra') return n.data.speakers.includes('rudra');
      if (filter === 'cameos')
        return (
          n.data.speakers.includes('anshul') ||
          n.data.speakers.includes('anshul-k') ||
          n.data.speakers.includes('vinay')
        );
      return n.data.genreId === filter;
    };

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { selectedId: selId, focusFilter: filter } = stateRef.current;

      const focusId = hoveredId ?? selId;
      const neighbors = focusId ? adjacency.get(focusId) : undefined;
      const hasFilter = filter !== 'all';

      if (cameraFlightRef.current.active) {
        camera.position.lerp(cameraFlightRef.current.targetPos, 0.08);
        controls.target.lerp(cameraFlightRef.current.lookAt, 0.09);
        if (
          camera.position.distanceTo(cameraFlightRef.current.targetPos) < 0.8 &&
          controls.target.distanceTo(cameraFlightRef.current.lookAt) < 0.5
        ) {
          cameraFlightRef.current.active = false;
        }
      }

      controls.update();
      dustPoints.rotation.y = t * 0.006;

      // Genre anchors fade when filtering
      for (const ga of genreAnchors) {
        const show = !hasFilter || filter === ga.id;
        ga.el.style.opacity = show ? '1' : '0.12';
      }

      for (const [id, vis] of nodeVisuals.entries()) {
        const n = vis.node;
        const isFocus = focusId === id;
        const isNeighbor = neighbors ? neighbors.has(id) : false;
        const match = matchesFocus(n, filter);

        let alpha = 1;
        if (focusId) {
          alpha = isFocus ? 1 : isNeighbor ? 0.96 : 0.26;
        } else if (hasFilter) {
          alpha = match ? 1 : 0.24;
        }

        const baseScale = vis.coreMesh.userData.baseScale as number;
        const isPerson = n.kind === 'person';
        const isPrimary = isPerson && n.data.role === 'primary';
        const personPulse = isPerson ? 1 + Math.sin(t * 2.2) * 0.06 : 1;

        vis.coreMesh.scale.setScalar(baseScale * (isFocus ? 1.25 : 1) * personPulse);
        if (isPerson) vis.coreMesh.rotation.y = t * 0.45;
        vis.coreMat.opacity = alpha;

        if (vis.ringMesh && vis.ringMat) {
          vis.ringMesh.rotation.z = t * 0.45;
          vis.ringMat.opacity = (isPrimary ? 0.72 : 0.42) * alpha;
        }
        if (vis.outerRingMesh && vis.outerRingMat) {
          vis.outerRingMesh.rotation.z = -t * 0.3;
          vis.outerRingMat.opacity = 0.34 * alpha;
        }

        vis.glowMat.opacity =
          (isFocus ? 0.95 : isPrimary ? 0.9 : isPerson ? 0.6 : 0.22) * alpha;

        // When a node/person is focused, ONLY show labels for the focused node & its connected neighbors
        const dist = camera.position.distanceTo(vis.group.position);
        const showLabel = focusId
          ? isFocus || isNeighbor
          : hasFilter
          ? match
          : n.kind === 'person' || dist < 245;

        vis.labelRoot.style.opacity = showLabel
          ? isFocus
            ? '1'
            : isNeighbor
            ? '0.94'
            : '0.85'
          : '0';

        // Show 1-line reaction bubble cleanly on hovered/selected node
        vis.reactionEl.style.display = isFocus ? 'block' : 'none';
      }

      for (const ev of edgeVisuals) {
        const s = ev.link.source as unknown as SimNode;
        const tgt = ev.link.target as unknown as SimNode;

        const isConnected = focusId !== null && (s.id === focusId || tgt.id === focusId);

        if (focusId) {
          ev.mat.opacity = isConnected ? 0.72 : 0.045;
        } else if (hasFilter) {
          const both = matchesFocus(s, filter) && matchesFocus(tgt, filter);
          ev.mat.opacity = both ? 0.36 : 0.04;
        } else {
          ev.mat.opacity = ev.link.kind === 'speaker' ? 0.075 : 0.17;
        }
      }

      renderer.render(scene, camera);
      labelRenderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      controls.removeEventListener('start', onControlStart);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerCancel);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      if (labelRenderer.domElement.parentNode === container) {
        container.removeChild(labelRenderer.domElement);
      }
    };
  }, []);

  // Fly camera to selected node (shifts lookAt so dot stays clear of ReactionCard on desktop, iPad & mobile)
  useEffect(() => {
    if (!selectedId) return;
    const node = simNodesMapRef.current.get(selectedId);
    if (!node) return;

    const w = containerRef.current?.clientWidth ?? window.innerWidth;
    const isMobile = w < 768;

    const nodePos = new THREE.Vector3(node.x, node.y, node.z);
    const dir = nodePos.clone();
    if (dir.lengthSq() < 1) dir.set(0, 0.2, 1);
    dir.normalize();

    const isPerson = node.kind === 'person';
    const dist = isPerson
      ? isMobile
        ? 340
        : w < 1024
        ? 290
        : 265
      : isMobile
      ? 260
      : w < 1024
      ? 230
      : 210;
    const targetPos = nodePos.clone().add(dir.clone().multiplyScalar(dist)).add(new THREE.Vector3(0, 22, 0));

    // Compute camera right & up vectors to offset lookAt away from UI card
    const forward = nodePos.clone().sub(targetPos).normalize();
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(right, forward).normalize();

    const lookAt = nodePos.clone();
    if (isMobile) {
      // Shift lookAt down so selected node sits in upper half above the mobile bottom sheet
      lookAt.add(up.multiplyScalar(-28));
    } else {
      // Shift lookAt right on iPad & desktop so selected node sits clear of the right-side card
      lookAt.add(right.multiplyScalar(w < 1024 ? 44 : 38));
    }

    cameraFlightRef.current = {
      active: true,
      targetPos,
      lookAt,
    };
  }, [selectedId]);

  // Fly camera to genre when clicked
  useEffect(() => {
    if (selectedId) return;
    const genre = GENRES.find((g) => g.id === focusFilter);
    if (!genre) return;
    const w = containerRef.current?.clientWidth ?? window.innerWidth;
    const isMobile = w < 768;

    const target = new THREE.Vector3(...genre.center);
    const dir = target.clone().normalize();
    if (dir.lengthSq() < 0.01) dir.set(0, 0.2, 1);

    cameraFlightRef.current = {
      active: true,
      targetPos: target.clone().add(dir.multiplyScalar(isMobile ? 250 : 195)).add(new THREE.Vector3(0, 28, 0)),
      lookAt: target,
    };
  }, [focusFilter, selectedId]);

  // Reset camera
  useEffect(() => {
    if (resetTrigger === 0) return;
    const w = containerRef.current?.clientWidth ?? window.innerWidth;
    const h = Math.max(containerRef.current?.clientHeight ?? window.innerHeight, 1);
    cameraFlightRef.current = {
      active: true,
      targetPos: getOverviewPos(w / h),
      lookAt: new THREE.Vector3(0, 0, 0),
    };
  }, [resetTrigger]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full touch-none cursor-grab active:cursor-grabbing"
    />
  );
};
