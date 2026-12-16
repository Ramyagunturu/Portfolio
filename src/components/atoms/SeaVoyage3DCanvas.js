'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  buildIslandForWaypoint,
  buildSailBoat,
  createOceanMesh,
  buildSeagulls,
  buildFloatingPetals,
  toonMat,
} from '@/lib/seaWorldBuilder';

const SKY_PALETTES = {
  day: {
    bgClass: 'from-[#6EAEE0] via-[#A9D5F3] to-[#CFE7F7]',
    fog: new THREE.Color(0xa8d4f0),
    deep: new THREE.Color(0.14, 0.52, 0.72),
    mid: new THREE.Color(0.20, 0.61, 0.80),
    hemiSky: new THREE.Color(0xf6fbff),
    sun: new THREE.Color(0xfff8e6),
    sunIntensity: 1.9,
  },
  sunset: {
    bgClass: 'from-[#EC8D71] via-[#F6BC96] to-[#FCE0C4]',
    fog: new THREE.Color(0xf4be97),
    deep: new THREE.Color(0.14, 0.36, 0.55),
    mid: new THREE.Color(0.24, 0.48, 0.65),
    hemiSky: new THREE.Color(0xffdfc4),
    sun: new THREE.Color(0xffb473),
    sunIntensity: 2.1,
  },
  night: {
    bgClass: 'from-[#162740] via-[#213B5E] to-[#2E527B]',
    fog: new THREE.Color(0x233d60),
    deep: new THREE.Color(0.06, 0.17, 0.31),
    mid: new THREE.Color(0.11, 0.25, 0.43),
    hemiSky: new THREE.Color(0x88b2e6),
    sun: new THREE.Color(0xd2e4ff),
    sunIntensity: 1.15,
  },
};

/**
 * SeaVoyage3DCanvas
 * Full-screen WebGL Three.js cel-shaded 3D archipelago & sailing engine.
 * - Camera orbits ("makes a round") dynamically around each island as the user scrolls.
 * - Supports 3D raycast hover-lift & direct click navigation on any 3D island.
 * - Supports live smoothly-interpolated Day / Golden Sunset / Night atmosphere modes.
 */
export default function SeaVoyage3DCanvas({
  waypoints = [],
  activeIndex = 0,
  skyTheme = 'day',
  onSelectWaypoint,
}) {
  const mountRef = useRef(null);
  const labelRefs = useRef([]);
  const onSelectRef = useRef(onSelectWaypoint);
  const activeIndexRef = useRef(activeIndex);
  const skyThemeRef = useRef(skyTheme);

  useEffect(() => {
    onSelectRef.current = onSelectWaypoint;
  }, [onSelectWaypoint]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    skyThemeRef.current = skyTheme;
  }, [skyTheme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || waypoints.length === 0) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const initialPalette = SKY_PALETTES[skyThemeRef.current] || SKY_PALETTES.day;
    scene.fog = new THREE.Fog(initialPalette.fog.clone(), 68, 200);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.5, 280);
    camera.position.set(1.5, 11.2, 24.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(initialPalette.hemiSky.clone(), 0x3b869e, 1.35);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(initialPalette.sun.clone(), initialPalette.sunIntensity);
    sun.position.set(35, 55, 40);
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0x9bd3f5, 0.6);
    fill.position.set(-40, 20, -25);
    scene.add(fill);

    const { mesh: ocean, material: oceanMat } = createOceanMesh();
    oceanMat.uniforms.uDeepColor.value.copy(initialPalette.deep);
    oceanMat.uniforms.uMidColor.value.copy(initialPalette.mid);
    scene.add(ocean);

    // Outer perimeter horizon silhouettes
    const horizonGroup = new THREE.Group();
    for (let i = 0; i < 28; i++) {
      const ang = (i / 28) * Math.PI * 2;
      const dist = 245 + (i % 3) * 18;
      const hx = Math.cos(ang) * dist;
      const hz = Math.sin(ang) * dist - 165;
      if (Math.abs(hx) < 85 && hz > -340 && hz < 75) continue;

      const hillGeo = new THREE.ConeGeometry(18 + (i % 4) * 5, 11 + (i % 3) * 4, 6);
      const hill = new THREE.Mesh(hillGeo, toonMat(i % 2 === 0 ? 0x8db2bd : 0x7da4b0));
      hill.position.set(hx, 3.8, hz);
      horizonGroup.add(hill);
    }
    scene.add(horizonGroup);

    // Build interactive 3D islands & tag every mesh with waypointIndex for Raycaster
    const islandMeshes = [];
    const pickTargets = [];

    waypoints.forEach((wp, idx) => {
      const island = buildIslandForWaypoint(wp);
      island.position.set(wp.wx, 0, wp.wz);
      island.rotation.y = idx === 0 ? -0.18 : idx % 2 === 0 ? 0.16 : -0.22;
      island.traverse((obj) => {
        if (obj.isMesh && !obj.userData?.isFoamRing) {
          obj.userData.waypointIndex = idx;
          pickTargets.push(obj);
        }
      });
      scene.add(island);
      islandMeshes.push(island);
    });

    const heroLeftNeighbor = buildIslandForWaypoint({ id: 'house' });
    heroLeftNeighbor.position.set(-22, 0, -13);
    heroLeftNeighbor.scale.set(0.92, 0.92, 0.92);
    scene.add(heroLeftNeighbor);

    const whaleGroup = new THREE.Group();
    const whaleBody = new THREE.Mesh(new THREE.SphereGeometry(1.7, 10, 8), toonMat(0x284352));
    whaleBody.scale.set(1.3, 0.55, 2.2);
    whaleGroup.add(whaleBody);
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.3, 4), toonMat(0x1f3644));
    fin.position.set(0, 0.9, -0.3);
    fin.rotation.x = -0.35;
    whaleGroup.add(fin);
    whaleGroup.position.set(3.5, -0.45, -18);
    scene.add(whaleGroup);

    // Curved shoreline sea route
    const routePoints = [];
    waypoints.forEach((wp, i) => {
      const side = i % 2 === 0 ? 1 : -1;
      if (i === 0) {
        routePoints.push(new THREE.Vector3(wp.wx + 5.5, 0.05, wp.wz + 9.5));
        routePoints.push(new THREE.Vector3(wp.wx + 11.2, 0.05, wp.wz + 1.5));
      } else {
        routePoints.push(new THREE.Vector3(wp.wx - side * 11.5, 0.05, wp.wz + 7.8));
        routePoints.push(new THREE.Vector3(wp.wx + side * 6.5, 0.05, wp.wz + 10.5));
      }
    });
    const seaRoute = new THREE.CatmullRomCurve3(routePoints, false, 'catmullrom', 0.45);

    const routeDotGeo = new THREE.SphereGeometry(0.18, 6, 6);
    const routeDotMat = new THREE.MeshBasicMaterial({
      color: 0xfbf8f1,
      transparent: true,
      opacity: 0.72,
    });
    seaRoute.getPoints(140).forEach((pt) => {
      const dot = new THREE.Mesh(routeDotGeo, routeDotMat);
      dot.position.set(pt.x, 0.14, pt.z);
      scene.add(dot);
    });

    const boat = buildSailBoat();
    scene.add(boat);

    const { group: gullGroup, gulls } = buildSeagulls(18, 85, 320);
    scene.add(gullGroup);

    const { group: petalGroup, petals } = buildFloatingPetals(130);
    scene.add(petalGroup);

    // Interaction state & Raycaster
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const pointerNdc = new THREE.Vector2(99, 99);
    const raycaster = new THREE.Raycaster();
    let hoveredIslandIdx = -1;
    let pointerOverUi = false;

    const scrollState = {
      currentFloat: 0,
      targetFloat: 0,
    };

    const computeScrollTargets = () => {
      const viewMid = window.scrollY + window.innerHeight * 0.46;
      const centers = waypoints.map((wp) => {
        const el = document.getElementById(wp.id);
        return el ? el.offsetTop + el.offsetHeight * 0.46 : 0;
      });

      if (centers.length <= 1 || viewMid <= centers[0]) {
        scrollState.targetFloat = 0;
        return;
      }

      const last = centers.length - 1;
      if (viewMid >= centers[last]) {
        scrollState.targetFloat = last;
        return;
      }

      for (let i = 0; i < last; i++) {
        if (viewMid >= centers[i] && viewMid <= centers[i + 1]) {
          const span = Math.max(1, centers[i + 1] - centers[i]);
          scrollState.targetFloat = i + (viewMid - centers[i]) / span;
          return;
        }
      }
    };

    const isInteractiveDom = (target) =>
      target instanceof Element &&
      Boolean(target.closest('button, a, input, [role="dialog"], [data-interactive-card="true"], header, footer'));

    const handleMouseMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerOverUi = isInteractiveDom(e.target);
    };

    const handleCanvasClick = (e) => {
      if (isInteractiveDom(e.target)) return;
      if (hoveredIslandIdx >= 0 && waypoints[hoveredIslandIdx] && onSelectRef.current) {
        onSelectRef.current(waypoints[hoveredIslandIdx].id, hoveredIslandIdx);
      }
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      computeScrollTargets();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleCanvasClick);
    window.addEventListener('scroll', computeScrollTargets, { passive: true });
    window.addEventListener('resize', handleResize);
    computeScrollTargets();

    const tempVec = new THREE.Vector3();
    const lookTarget = new THREE.Vector3(0.5, 2.3, -9);
    const desiredCamPos = new THREE.Vector3(1.5, 11.2, 24.5);
    const desiredLook = new THREE.Vector3(0.5, 2.3, -9);
    const clock = new THREE.Clock();
    let rafId;
    let prevBoatRotY = 0;

    const animate = () => {
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;

      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      scrollState.currentFloat += (scrollState.targetFloat - scrollState.currentFloat) * 0.065;

      // Smoothly transition sky / fog / sunlight / ocean colors when theme toggles
      const pal = SKY_PALETTES[skyThemeRef.current] || SKY_PALETTES.day;
      scene.fog.color.lerp(pal.fog, 0.05);
      hemi.color.lerp(pal.hemiSky, 0.05);
      sun.color.lerp(pal.sun, 0.05);
      sun.intensity = THREE.MathUtils.lerp(sun.intensity, pal.sunIntensity, 0.05);
      oceanMat.uniforms.uDeepColor.value.lerp(pal.deep, 0.05);
      oceanMat.uniforms.uMidColor.value.lerp(pal.mid, 0.05);
      oceanMat.uniforms.uTime.value = elapsed;

      // Three.js Raycast hover detection over open ocean
      if (pointerOverUi) {
        hoveredIslandIdx = -1;
        if (document.body.style.cursor === 'pointer') {
          document.body.style.cursor = '';
        }
      } else {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(pickTargets, false);
        const nextIdx = hits.length > 0 ? hits[0].object.userData.waypointIndex ?? -1 : -1;
        hoveredIslandIdx = nextIdx;
        document.body.style.cursor = nextIdx >= 0 ? 'pointer' : '';
      }

      // Boat cruises and banks around curved shoreline loops
      const t = Math.min(
        0.995,
        Math.max(0.005, scrollState.currentFloat / Math.max(1, waypoints.length - 1))
      );
      const boatPos = seaRoute.getPointAt(t);
      const boatAhead = seaRoute.getPointAt(Math.min(0.999, t + 0.012));

      boat.position.set(boatPos.x, Math.sin(elapsed * 2.8) * 0.14, boatPos.z);
      boat.lookAt(boatAhead.x, boat.position.y, boatAhead.z);

      const turnVel = boat.rotation.y - prevBoatRotY;
      prevBoatRotY = boat.rotation.y;
      boat.rotation.z = THREE.MathUtils.clamp(
        Math.sin(elapsed * 2.2) * 0.05 - turnVel * 1.4,
        -0.32,
        0.32
      );

      boat.traverse((child) => {
        if (child.userData?.isWake && child.material?.uniforms) {
          child.material.uniforms.uTime.value = elapsed;
        }
        if (child.userData?.isFlag) {
          child.rotation.y = Math.sin(elapsed * 6.8) * 0.3;
        }
      });

      // Animate every island's custom 3D animations + hover elevation feedback
      islandMeshes.forEach((isl, i) => {
        const isHovered = i === hoveredIslandIdx;
        const targetLift = isHovered ? 0.65 : 0;
        const baseBob = Math.sin(elapsed * 1.15 + i * 0.9) * 0.09;
        isl.position.y = THREE.MathUtils.lerp(isl.position.y, baseBob + targetLift, 0.12);

        const targetScale = isHovered ? 1.045 : 1.0;
        const curScale = THREE.MathUtils.lerp(isl.scale.x, targetScale, 0.12);
        isl.scale.set(curScale, curScale, curScale);

        isl.traverse((child) => {
          if (child.userData?.isRotator) {
            child.rotation.y += dt * (isHovered ? 1.85 : 0.95);
          }
          if (child.userData?.isZSpinner) {
            child.rotation.z -= dt * (isHovered ? 4.2 : 2.4);
          }
          if (child.userData?.isBobber) {
            child.position.y += Math.sin(elapsed * 2.1 + i) * 0.004;
          }
          if (child.userData?.isSwayer) {
            child.rotation.z = Math.sin(elapsed * 1.6 + i) * 0.05;
          }
          if (child.userData?.isFoamRing) {
            const pulse = 1 + Math.sin(elapsed * 2.0 + (child.userData.phase || 0)) * 0.045;
            child.scale.set(pulse, 1, pulse);
          }
          if (child.userData?.isPuff) {
            const cycle = (elapsed * 0.55 + (child.userData.phase || 0)) % 3.0;
            child.position.y = (child.userData.baseY || 8) + cycle * 1.25;
            const s = 0.7 + cycle * 0.35;
            child.scale.set(s, s, s);
            if (child.material) {
              child.material.opacity = Math.max(0, 0.75 * (1 - cycle / 3.0));
            }
          }
        });
      });

      heroLeftNeighbor.traverse((child) => {
        if (child.userData?.isRotator) child.rotation.y += dt * 0.75;
      });

      whaleGroup.position.y = -0.55 + Math.sin(elapsed * 0.9) * 0.65;
      whaleGroup.rotation.x = Math.cos(elapsed * 0.9) * 0.15;

      petals.forEach((p) => {
        const d = p.userData;
        p.position.y -= dt * d.speedY;
        p.position.x = d.baseX + Math.sin(elapsed * 1.3 + d.phase) * 1.4;
        p.rotation.x += dt * 1.6;
        p.rotation.y += dt * 1.1;
        if (p.position.y < 0.2) p.position.y = 14;
      });

      gulls.forEach((g) => {
        const d = g.userData;
        const flap = Math.sin(elapsed * 5.4 + d.phase) * 0.45;
        d.wingL.rotation.z = 0.25 + flap;
        d.wingR.rotation.z = -0.25 - flap;
        g.position.x = d.baseX + Math.sin(elapsed * d.speed + d.phase) * 4.5;
        g.position.z = d.baseZ + Math.cos(elapsed * d.speed * 0.7 + d.phase) * 4.5;
      });

      // Orbital ("making round") Camera Choreography between Waypoint Islands
      const f = scrollState.currentFloat;
      const i0 = Math.floor(f);
      const i1 = Math.min(waypoints.length - 1, i0 + 1);
      const frac = f - i0;
      const smoothFrac = frac * frac * (3 - 2 * frac);

      const wp0 = waypoints[i0];
      const wp1 = waypoints[i1];

      const focusX = THREE.MathUtils.lerp(wp0.wx, wp1.wx, smoothFrac);
      const focusZ = THREE.MathUtils.lerp(wp0.wz, wp1.wz, smoothFrac);

      const orbitAngle = Math.sin(f * Math.PI * 0.85) * 0.95 + mouse.x * 0.22;
      const orbitRadius = THREE.MathUtils.lerp(20.5, 25.0, Math.max(0, 1 - f * 1.6));
      const heroBlend = Math.max(0, 1 - f * 1.9);

      const align0 = wp0.cardAlign === 'left' ? -6.8 : wp0.cardAlign === 'right' ? 6.8 : 0;
      const align1 = wp1.cardAlign === 'left' ? -6.8 : wp1.cardAlign === 'right' ? 6.8 : 0;
      const framingShift = THREE.MathUtils.lerp(align0, align1, smoothFrac);
      const rightX = Math.cos(orbitAngle);
      const rightZ = -Math.sin(orbitAngle);

      const sailCamX = focusX + Math.sin(orbitAngle) * orbitRadius;
      const sailCamY = 10.6 - mouse.y * 1.5;
      const sailCamZ = focusZ + Math.cos(orbitAngle) * orbitRadius;

      const heroCamX = 1.5 + mouse.x * 2.5;
      const heroCamY = 11.2 - mouse.y * 1.4;
      const heroCamZ = 24.5;

      desiredCamPos.set(
        THREE.MathUtils.lerp(sailCamX, heroCamX, heroBlend),
        THREE.MathUtils.lerp(sailCamY, heroCamY, heroBlend),
        THREE.MathUtils.lerp(sailCamZ, heroCamZ, heroBlend)
      );

      desiredLook.set(
        THREE.MathUtils.lerp(focusX + rightX * framingShift + mouse.x * 0.9, 0.5 + mouse.x * 1.2, heroBlend),
        2.1,
        THREE.MathUtils.lerp(focusZ + rightZ * framingShift, -9.5, heroBlend)
      );

      camera.position.lerp(desiredCamPos, 0.085);
      lookTarget.lerp(desiredLook, 0.085);
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);

      const w = window.innerWidth;
      const h = window.innerHeight;
      const activeIdx = activeIndexRef.current;

      waypoints.forEach((wp, idx) => {
        const el = labelRefs.current[idx];
        if (!el) return;

        tempVec.set(wp.wx, wp.labelHeight ?? -0.15, wp.wz);
        const dist = camera.position.distanceTo(tempVec);
        tempVec.project(camera);

        if (tempVec.z > 1 || tempVec.z < -1 || dist > 56) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          return;
        }

        const sx = (tempVec.x * 0.5 + 0.5) * w;
        const sy = (-tempVec.y * 0.5 + 0.5) * h + 46;

        const activeWp = waypoints[activeIdx];
        if (w >= 1024 && activeIdx > 0 && activeWp) {
          if (activeWp.cardAlign === 'right' && sx > w * 0.44) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            return;
          }
          if (activeWp.cardAlign === 'left' && sx < w * 0.56) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            return;
          }
        }

        if (sx < 75 || sx > w - 75 || sy < 85 || sy > h - 85) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          return;
        }

        const alpha = Math.max(0, Math.min(1, 1 - (dist - 42) / 14));
        el.style.opacity = String(alpha);
        el.style.pointerEvents = alpha > 0.35 ? 'auto' : 'none';
        const isHov = idx === hoveredIslandIdx;
        const scale = isHov ? 1.16 : idx === activeIdx ? 1.1 : 1;
        el.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%) scale(${scale})`;
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleCanvasClick);
      window.removeEventListener('scroll', computeScrollTargets);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [waypoints]);

  const bgGradient = (SKY_PALETTES[skyTheme] || SKY_PALETTES.day).bgClass;

  return (
    <div className={`fixed inset-0 z-0 overflow-hidden bg-gradient-to-b ${bgGradient} transition-colors duration-700`}>
      <div ref={mountRef} className="w-full h-full pointer-events-none" />

      {/* Crisp Clickable Floating Island Labels */}
      <div className="fixed inset-0 z-[5] pointer-events-none">
        {waypoints.map((wp, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={wp.id}
              ref={(el) => {
                labelRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => onSelectRef.current && onSelectRef.current(wp.id, idx)}
              style={{ opacity: 0, top: 0, left: 0 }}
              className={`absolute transition-colors cursor-pointer select-none ${
                isActive && idx > 0
                  ? 'px-3.5 py-1 rounded-lg bg-[#FFFFFF] text-[#17222D] border-2 border-[#17222D] text-sm font-display font-extrabold tracking-tight shadow-[4px_4px_0_rgba(23,34,45,0.28)]'
                  : isActive
                  ? 'px-3 py-1 rounded-md bg-[#17222D] text-[#FFFFFF] border-2 border-[#17222D] text-xs font-display font-bold shadow-[3px_3px_0_rgba(23,34,45,0.22)]'
                  : 'px-3 py-1 rounded-md bg-[#FFFFFF]/95 text-[#17222D] border-2 border-[#17222D] hover:bg-[#FFE9B8] text-xs font-display font-bold shadow-[3px_3px_0_rgba(23,34,45,0.22)]'
              }`}
            >
              {wp.shortTitle}
            </button>
          );
        })}
      </div>
    </div>
  );
}
