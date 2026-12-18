'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Pause, Play } from 'lucide-react';

export default function BackgroundScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [motionPaused, setMotionPaused] = useState(false);
  const motionPausedRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setMotionPaused(true);
      motionPausedRef.current = true;
    }
  }, []);

  useEffect(() => {
    motionPausedRef.current = motionPaused;
  }, [motionPaused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7);

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const count = 260;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const primary = new THREE.Color('#10B981');
    const dim = new THREE.Color('#2A4A3E');

    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 24;
      positions[i * 3 + 1] = (rand() - 0.5) * 14;
      positions[i * 3 + 2] = (rand() - 0.5) * 12 - 3;

      const mixColor = rand() > 0.72 ? primary : dim;
      colors[i * 3] = mixColor.r;
      colors[i * 3 + 1] = mixColor.g;
      colors[i * 3 + 2] = mixColor.b;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);

    const grid = new THREE.GridHelper(36, 36, '#10B981', '#0D261D');
    grid.position.set(0, -4.4, -5);
    grid.rotation.x = 0.08;
    scene.add(grid);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);

      if (!motionPausedRef.current) {
        const t = clock.elapsedTime;
        points.rotation.y += delta * 0.015;
        points.rotation.x = THREE.MathUtils.lerp(points.rotation.x, pointer.y * 0.04, 0.03);
        points.rotation.z = THREE.MathUtils.lerp(points.rotation.z, -pointer.x * 0.03, 0.03);
        grid.position.z = ((t * 0.25) % 1) - 5;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      pointsGeo.dispose();
      pointsMat.dispose();
      grid.geometry.dispose();
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => m.dispose());
      } else {
        grid.material.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-70"
      >
        <div ref={containerRef} className="h-full w-full" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_20%,#050706_85%)]" />
      </div>

      <button
        type="button"
        onClick={() => setMotionPaused((prev) => !prev)}
        aria-pressed={motionPaused}
        aria-label={motionPaused ? 'Putar animasi latar 3D' : 'Jeda animasi latar 3D'}
        className="fixed right-4 bottom-4 z-40 inline-flex min-h-[44px] items-center gap-1.5 rounded border border-control-border bg-obsidian-950/90 px-3 py-2 font-mono text-xs text-sage transition-colors hover:border-signal hover:text-bone active:bg-obsidian-800"
      >
        {motionPaused ? (
          <>
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Putar Latar</span>
          </>
        ) : (
          <>
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Jeda Latar</span>
          </>
        )}
      </button>
    </>
  );
}
