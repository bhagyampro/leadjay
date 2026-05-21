import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import GSAP from 'gsap';

export default function ThreeVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    // Use ResizeObserver for responsive canvas sizing without window size hardcoding
    const observer = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width, height } = entries[0].contentRect;
      setDimensions({ width: width || 400, height: height || 300 });
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mountRef.current || dimensions.width === 0 || dimensions.height === 0) return;

    const canvas = mountRef.current;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xfdf8f8, 0.015);

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      dimensions.width / dimensions.height,
      0.1,
      100
    );
    camera.position.z = 25;

    // WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(dimensions.width, dimensions.height);

    // Group for mouse interaction rotation
    const constellationGroup = new THREE.Group();
    scene.add(constellationGroup);

    // Create 3D lead node particles representing outreach contacts
    const count = 45;
    const pointsGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const orbitRadius = 8;
    for (let i = 0; i < count; i++) {
      // Spherized random positioning
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = orbitRadius * (0.8 + 0.4 * Math.random());

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Color nodes in elegant Aero Modernist orange and deep lavender gradients
      const isOrange = Math.random() > 0.4;
      if (isOrange) {
        colors[i * 3] = 0.97;     // R: 249
        colors[i * 3 + 1] = 0.45; // G: 115
        colors[i * 3 + 2] = 0.09; // B: 15
      } else {
        colors[i * 3] = 0.39;     // R: 99
        colors[i * 3 + 1] = 0.4;  // G: 102
        colors[i * 3 + 2] = 0.94; // B: 241
      }
    }

    pointsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom glowing round texture for B2B nodes
    const canvasTexture = document.createElement('canvas');
    canvasTexture.width = 16;
    canvasTexture.height = 16;
    const ctx = canvasTexture.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.5, 'rgba(249,115,22,0.8)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const dotTexture = new THREE.CanvasTexture(canvasTexture);

    const pointsMaterial = new THREE.PointsMaterial({
      size: 0.65,
      vertexColors: true,
      map: dotTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const leadNodes = new THREE.Points(pointsGeometry, pointsMaterial);
    constellationGroup.add(leadNodes);

    // Draw deliverability vector connection lines
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xe0c0b1,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
    });

    const linePositions: number[] = [];
    // Connect proximate nodes with lines
    for (let i = 0; i < count; i++) {
      const idx1 = i * 3;
      const x1 = positions[idx1];
      const y1 = positions[idx1 + 1];
      const z1 = positions[idx1 + 2];

      for (let j = i + 1; j < count; j++) {
        const idx2 = j * 3;
        const x2 = positions[idx2];
        const y2 = positions[idx2 + 1];
        const z2 = positions[idx2 + 2];

        const dist = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2 + (z1 - z2) ** 2);
        if (dist < 4.2) {
          linePositions.push(x1, y1, z1, x2, y2, z2);
        }
      }
    }

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linePositions, 3)
    );

    const constellationLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    constellationGroup.add(constellationLines);

    // Light sources for depth
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xf97316, 1.5);
    dirLight1.position.set(5, 10, 7);
    scene.add(dirLight1);

    // GSAP animated entrance of nodes scale
    constellationGroup.scale.set(0.1, 0.1, 0.1);
    GSAP.to(constellationGroup.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 2.2,
      ease: 'elastic.out(1, 0.75)',
    });

    // Mouse movement interaction tracking
    let targetX = 0;
    let targetY = 0;
    const handleMouseMove = (event: MouseEvent) => {
      const rawX = event.clientX - dimensions.width / 2;
      const rawY = event.clientY - dimensions.height / 2;
      targetX = (rawX / dimensions.width) * 0.45;
      targetY = (rawY / dimensions.height) * 0.45;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Clock for base animation speed
    const clock = new THREE.Clock();

    // Render loop function
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Constant rotational spin representing active deliverability nodes
      constellationGroup.rotation.y = elapsedTime * 0.045;
      constellationGroup.rotation.x = elapsedTime * 0.015;

      // Soft mouse gravity follow-up
      constellationGroup.rotation.y += (targetX - constellationGroup.rotation.y) * 0.05;
      constellationGroup.rotation.x += (targetY - constellationGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Clean disposal and unmount sequence avoiding memory leaks completely
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      if (renderer) {
        renderer.dispose();
      }
      pointsGeometry.dispose();
      pointsMaterial.dispose();
      dotTexture.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
    };
  }, [dimensions]);

  return (
    <div
      ref={containerRef}
      id="three-node-constellation"
      className="w-full h-full relative cursor-grab flex items-center justify-center bg-transparent"
    >
      <canvas ref={mountRef} className="max-w-full block" />
    </div>
  );
}
