'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { portfolioData } from '@/data/portfolio';

interface HeroCard3DProps {
  isFlipped: boolean;
}

const CARD_W = 2.62;
const CARD_H = 3.92;
const CARD_D = 0.095;
const CARD_R = 0.16;

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createRoundedCardShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function renderFrontCanvas(
  canvas: HTMLCanvasElement,
  photoImg: HTMLImageElement | null,
  errorText?: string
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = canvas.width;
  const H = canvas.height;

  ctx.save();
  ctx.clearRect(0, 0, W, H);
  roundedRectPath(ctx, 0, 0, W, H, 54);
  ctx.clip();

  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#0C1210');
  bgGrad.addColorStop(0.55, '#070B09');
  bgGrad.addColorStop(1, '#0B1410');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(16, 185, 129, 0.065)';
  ctx.lineWidth = 1.5;
  for (let gx = 64; gx < W; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H);
    ctx.stroke();
  }
  for (let gy = 64; gy < H; gy += 64) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }

  ctx.fillStyle = '#030504';
  roundedRectPath(ctx, W / 2 - 86, 36, 172, 26, 13);
  ctx.fill();
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#8FA39A';
  ctx.font = '600 24px monospace';
  ctx.fillText('UNILA // TEKNIK INFORMATIKA', 64, 122);

  ctx.beginPath();
  ctx.arc(W - 196, 114, 9, 0, Math.PI * 2);
  ctx.fillStyle = '#10B981';
  ctx.fill();

  ctx.fillStyle = '#34D399';
  ctx.font = '700 24px monospace';
  ctx.fillText('Heyyow', W - 174, 122);

  ctx.strokeStyle = 'rgba(16, 185, 129, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 152);
  ctx.lineTo(W - 64, 152);
  ctx.stroke();

  const px = 64;
  const py = 190;
  const pw = W - 128;
  const ph = 840;

  ctx.save();
  roundedRectPath(ctx, px, py, pw, ph, 26);
  ctx.clip();

  if (photoImg && photoImg.naturalWidth > 0) {
    const imgRatio = photoImg.naturalWidth / photoImg.naturalHeight;
    const boxRatio = pw / ph;
    let drawW = pw;
    let drawH = ph;
    let offsetX = px;
    let offsetY = py;

    if (imgRatio > boxRatio) {
      drawH = ph;
      drawW = ph * imgRatio;
      offsetX = px - (drawW - pw) / 2;
    } else {
      drawW = pw;
      drawH = pw / imgRatio;
      offsetY = py - (drawH - ph) * 0.28;
    }

    ctx.drawImage(photoImg, offsetX, offsetY, drawW, drawH);

    const photoOverlay = ctx.createLinearGradient(0, py + ph * 0.55, 0, py + ph);
    photoOverlay.addColorStop(0, 'rgba(5, 8, 7, 0)');
    photoOverlay.addColorStop(1, 'rgba(5, 8, 7, 0.88)');
    ctx.fillStyle = photoOverlay;
    ctx.fillRect(px, py, pw, ph);

    const edgeTint = ctx.createLinearGradient(px, py, px + pw, py);
    edgeTint.addColorStop(0, 'rgba(16, 185, 129, 0.14)');
    edgeTint.addColorStop(0.18, 'rgba(16, 185, 129, 0)');
    edgeTint.addColorStop(0.82, 'rgba(16, 185, 129, 0)');
    edgeTint.addColorStop(1, 'rgba(16, 185, 129, 0.14)');
    ctx.fillStyle = edgeTint;
    ctx.fillRect(px, py, pw, ph);
  } else {
    ctx.fillStyle = '#0F1814';
    ctx.fillRect(px, py, pw, ph);
    ctx.fillStyle = errorText ? '#F87171' : '#34D399';
    ctx.font = '600 26px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(errorText || 'MEMUAT FOTO...', W / 2, py + ph / 2);
    ctx.textAlign = 'left';
  }

  ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
  for (let sy = py; sy < py + ph; sy += 8) {
    ctx.fillRect(px, sy, pw, 2);
  }

  ctx.fillStyle = 'rgba(5, 10, 8, 0.78)';
  roundedRectPath(ctx, px + 26, py + ph - 74, 290, 46, 10);
  ctx.fill();
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#34D399';
  ctx.font = '600 22px monospace';
  ctx.fillText('BANDARLAMPUNG, ID', px + 46, py + ph - 43);

  ctx.restore();

  roundedRectPath(ctx, px, py, pw, ph, 26);
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const bLen = 42;
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 6;
  ctx.lineCap = 'square';
  ctx.beginPath();
  ctx.moveTo(px - 8, py + bLen);
  ctx.lineTo(px - 8, py - 8);
  ctx.lineTo(px + bLen, py - 8);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(px + pw - bLen, py - 8);
  ctx.lineTo(px + pw + 8, py - 8);
  ctx.lineTo(px + pw + 8, py + bLen);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(px - 8, py + ph - bLen);
  ctx.lineTo(px - 8, py + ph + 8);
  ctx.lineTo(px + bLen, py + ph + 8);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(px + pw - bLen, py + ph + 8);
  ctx.lineTo(px + pw + 8, py + ph + 8);
  ctx.lineTo(px + pw + 8, py + ph - bLen);
  ctx.stroke();

  ctx.fillStyle = '#F1F5F3';
  ctx.font = '700 72px system-ui, -apple-system, sans-serif';
  ctx.fillText(portfolioData.profile.name.toUpperCase(), 64, 1138);

  ctx.fillStyle = '#34D399';
  ctx.font = '600 28px monospace';
  ctx.fillText('INFORMATICS STUDENT', 64, 1192);

  ctx.strokeStyle = 'rgba(16, 185, 129, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 1236);
  ctx.lineTo(W - 64, 1236);
  ctx.stroke();

  ctx.fillStyle = '#6D857B';
  ctx.font = '600 20px monospace';
  ctx.fillText('INSTITUSI', 64, 1284);
  ctx.fillText('SERIAL ID', W - 320, 1284);

  ctx.fillStyle = '#E2ECE7';
  ctx.font = '600 28px system-ui, sans-serif';
  ctx.fillText('Universitas Lampung', 64, 1326);
  ctx.font = '600 26px monospace';
  ctx.fillText(portfolioData.profile.cardSerial, W - 320, 1326);

  const barY = 1384;
  const barH = 68;
  let bx = 64;
  const pattern = [
    6, 3, 12, 4, 6, 8, 3, 10, 5, 4, 14, 3, 7, 5, 9, 4, 6, 12, 4, 8, 3, 10, 6,
    5, 12, 4, 6, 9, 3, 8, 5, 14, 4, 7, 5, 10, 4, 6,
  ];
  ctx.fillStyle = 'rgba(16, 185, 129, 0.65)';
  for (let i = 0; i < pattern.length && bx < W - 260; i++) {
    const w = pattern[i];
    if (i % 2 === 0) {
      ctx.fillRect(bx, barY, w, barH);
    }
    bx += w + 6;
  }

  ctx.fillStyle = '#6D857B';
  ctx.font = '600 22px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('REV 2026.01', W - 64, 1428);
  ctx.textAlign = 'left';

  roundedRectPath(ctx, 14, 14, W - 28, H - 28, 44);
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.restore();
}

function drawBackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1536;
  const ctx = canvas.getContext('2d')!;
  const W = canvas.width;
  const H = canvas.height;

  ctx.clearRect(0, 0, W, H);
  roundedRectPath(ctx, 0, 0, W, H, 54);
  ctx.clip();

  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#080C0A');
  bgGrad.addColorStop(1, '#0D1512');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(16, 185, 129, 0.045)';
  ctx.lineWidth = 2;
  for (let i = -H; i < W + H; i += 44) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + H * 0.4, H);
    ctx.stroke();
  }

  ctx.fillStyle = '#030504';
  roundedRectPath(ctx, W / 2 - 86, 36, 172, 26, 13);
  ctx.fill();
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#34D399';
  ctx.font = '700 26px monospace';
  ctx.fillText('ID Card Ahmad Fauzi', 64, 138);

  ctx.strokeStyle = 'rgba(16, 185, 129, 0.3)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 168);
  ctx.lineTo(W - 64, 168);
  ctx.stroke();

  const rows = [
    ['PEMILIK', portfolioData.profile.name],
    ['PERAN', 'Pelajar'],
    ['STATUS', 'Mahasiswa Aktif'],
    ['UNIVERSITAS', 'Universitas Lampung'],
    ['JURUSAN', 'Teknik Elektro'],
    ['PRODI', 'Teknik Informatika'],
    ['DOMISILI', 'Bandarlampung, ID'],
    ['KOORDINAT', portfolioData.profile.coordinates],
  ];

  let ry = 248;
  rows.forEach(([label, val]) => {
    ctx.fillStyle = '#6D857B';
    ctx.font = '600 22px monospace';
    ctx.fillText(label, 64, ry);

    ctx.fillStyle = '#ECF3EF';
    ctx.font = '600 32px system-ui, sans-serif';
    ctx.fillText(val, 320, ry);

    ctx.strokeStyle = 'rgba(16, 185, 129, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(64, ry + 26);
    ctx.lineTo(W - 64, ry + 26);
    ctx.stroke();

    ry += 84;
  });

  const qSize = 260;
  const qx = 64;
  const qy = 978;
  ctx.fillStyle = '#060A08';
  roundedRectPath(ctx, qx, qy, qSize, qSize, 18);
  ctx.fill();
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
  ctx.lineWidth = 3;
  ctx.stroke();

  const cells = 9;
  const pad = 26;
  const cellW = (qSize - pad * 2) / cells;
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const isCorner =
        (r < 3 && c < 3) || (r < 3 && c > cells - 4) || (r > cells - 4 && c < 3);
      const hash = (r * 31 + c * 17 + r * c * 7) % 5;
      if (isCorner || hash === 0 || hash === 2) {
        ctx.fillStyle = isCorner ? '#10B981' : '#D2E6DC';
        ctx.fillRect(
          qx + pad + c * cellW + 2,
          qy + pad + r * cellW + 2,
          cellW - 4,
          cellW - 4
        );
      }
    }
  }

  const ax = 368;
  ctx.fillStyle = '#34D399';
  ctx.font = '700 24px monospace';
  ctx.fillText('ID Card', ax, 1026);

  ctx.fillStyle = '#9BB0A7';
  ctx.font = '400 25px system-ui, sans-serif';
  ctx.fillText('Rangkuman singkat mengenai,', ax, 1080);
  ctx.fillText('profil dan background', ax, 1118);
  ctx.fillText('pendidikan saya', ax, 1156);

  ctx.fillStyle = '#6D857B';
  ctx.font = '600 22px monospace';
  ctx.fillText('SERIAL: 2027 // ' + portfolioData.profile.cardSerial, ax, 1222);

  ctx.fillStyle = 'rgba(16, 185, 129, 0.1)';
  roundedRectPath(ctx, 64, 1320, W - 128, 130, 18);
  ctx.fill();
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#34D399';
  ctx.font = '700 24px monospace';
  ctx.fillText('Teknik Informatika // Universitas Lampung', 102, 1378);
  ctx.fillStyle = '#8FA39A';
  ctx.font = '500 22px monospace';
  ctx.fillText('Angkatan 2025 (Zetric 25)', 102, 1418);

  roundedRectPath(ctx, 14, 14, W - 28, H - 28, 44);
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
  ctx.lineWidth = 3;
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export default function HeroCard3D({ isFlipped }: HeroCard3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isFlippedRef = useRef(isFlipped);
  const dragRot = useRef({ x: 0, y: 0 });
  const hoverPointer = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const [cursorGrabbing, setCursorGrabbing] = useState(false);

  useEffect(() => {
    isFlippedRef.current = isFlipped;
  }, [isFlipped]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 520;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight('#ffffff', 0.95));

    const keyLight = new THREE.DirectionalLight('#FFF6E8', 1.7);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#10B981', 1.15);
    rimLight.position.set(-5, 2, 4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight('#34D399', 0.8);
    fillLight.position.set(0, -3.5, 3);
    scene.add(fillLight);

    const backLight = new THREE.DirectionalLight('#10B981', 1.1);
    backLight.position.set(0, 3, -5);
    scene.add(backLight);

    const ringGeo = new THREE.RingGeometry(2.22, 2.25, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#10B981',
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, 0, -0.85);
    scene.add(ringMesh);

    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    const bodyShape = createRoundedCardShape(CARD_W, CARD_H, CARD_R);
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: CARD_D,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.022,
      bevelSegments: 4,
      curveSegments: 24,
    });
    bodyGeo.center();
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: '#111A16',
      metalness: 0.82,
      roughness: 0.26,
      clearcoat: 0.55,
      clearcoatRoughness: 0.22,
    });
    cardGroup.add(new THREE.Mesh(bodyGeo, bodyMat));

    const rimShape = createRoundedCardShape(CARD_W + 0.04, CARD_H + 0.04, CARD_R + 0.015);
    const rimHole = createRoundedCardShape(CARD_W - 0.015, CARD_H - 0.015, CARD_R);
    rimShape.holes.push(rimHole);
    const rimGeo = new THREE.ExtrudeGeometry(rimShape, {
      depth: CARD_D * 0.48,
      bevelEnabled: false,
      curveSegments: 24,
    });
    rimGeo.center();
    const rimMat = new THREE.MeshStandardMaterial({
      color: '#10B981',
      emissive: '#10B981',
      emissiveIntensity: 0.65,
      metalness: 0.5,
      roughness: 0.2,
    });
    cardGroup.add(new THREE.Mesh(rimGeo, rimMat));

    const clipGroup = new THREE.Group();
    clipGroup.position.set(0, CARD_H / 2 + 0.13, 0);
    const clipBoxGeo = new THREE.BoxGeometry(0.56, 0.2, 0.14);
    const clipBoxMat = new THREE.MeshStandardMaterial({
      color: '#1D2B25',
      metalness: 0.9,
      roughness: 0.22,
    });
    clipGroup.add(new THREE.Mesh(clipBoxGeo, clipBoxMat));

    const clipTorusGeo = new THREE.TorusGeometry(0.13, 0.028, 12, 24);
    const clipTorusMat = new THREE.MeshStandardMaterial({
      color: '#34D399',
      emissive: '#065F46',
      emissiveIntensity: 0.4,
      metalness: 0.85,
      roughness: 0.18,
    });
    const clipTorus = new THREE.Mesh(clipTorusGeo, clipTorusMat);
    clipTorus.position.set(0, 0.14, 0);
    clipGroup.add(clipTorus);
    cardGroup.add(clipGroup);

    const faceZ = CARD_D / 2 + 0.025;
    const faceGeo = new THREE.PlaneGeometry(CARD_W - 0.04, CARD_H - 0.04);

    const frontCanvas = document.createElement('canvas');
    frontCanvas.width = 1024;
    frontCanvas.height = 1536;
    renderFrontCanvas(frontCanvas, null);

    const frontTexture = new THREE.CanvasTexture(frontCanvas);
    frontTexture.colorSpace = THREE.SRGBColorSpace;
    frontTexture.anisotropy = 8;
    frontTexture.needsUpdate = true;

    const frontMat = new THREE.MeshPhysicalMaterial({
      map: frontTexture,
      transparent: true,
      roughness: 0.28,
      metalness: 0.12,
      clearcoat: 0.75,
      clearcoatRoughness: 0.18,
    });
    const frontMesh = new THREE.Mesh(faceGeo, frontMat);
    frontMesh.position.set(0, 0, faceZ);
    cardGroup.add(frontMesh);

    const backTexture = drawBackTexture();
    const backMat = new THREE.MeshPhysicalMaterial({
      map: backTexture,
      transparent: true,
      roughness: 0.32,
      metalness: 0.18,
      clearcoat: 0.6,
      clearcoatRoughness: 0.24,
    });
    const backMesh = new THREE.Mesh(faceGeo, backMat);
    backMesh.position.set(0, 0, -faceZ);
    backMesh.rotation.y = Math.PI;
    cardGroup.add(backMesh);

    let active = true;
    const photoUrl = portfolioData.profile.photoUrl;
    const img = new Image();

    const applyPhoto = () => {
      if (!active || img.naturalWidth === 0) return;
      renderFrontCanvas(frontCanvas, img);
      frontTexture.needsUpdate = true;
    };

    img.onload = applyPhoto;
    img.onerror = () => {
      if (!active) return;
      console.error('Gagal memuat foto dari:', photoUrl);
      renderFrontCanvas(frontCanvas, null, `ERR: ${photoUrl}`);
      frontTexture.needsUpdate = true;
    };

    const sep = photoUrl.includes('?') ? '&' : '?';
    img.src = `${photoUrl}${sep}t=${Date.now()}`;

    if (img.complete && img.naturalWidth > 0) {
      applyPhoto();
    }

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width || 420;
      const h = entry.contentRect.height || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      cardGroup.position.y = prefersReduced ? 0 : Math.sin(t * 1.45) * 0.085;

      const flipOffset = isFlippedRef.current ? Math.PI : 0;
      const pointerY = isDragging.current ? 0 : hoverPointer.current.x * 0.24;
      const pointerX = isDragging.current ? 0 : -hoverPointer.current.y * 0.16;

      const targetRotY = flipOffset + dragRot.current.y + pointerY;
      const targetRotX = THREE.MathUtils.clamp(dragRot.current.x + pointerX, -0.55, 0.55);

      const lerpFactor = prefersReduced ? 1 : Math.min(1, delta * 7);
      cardGroup.rotation.y = THREE.MathUtils.lerp(
        cardGroup.rotation.y,
        targetRotY,
        lerpFactor
      );
      cardGroup.rotation.x = THREE.MathUtils.lerp(
        cardGroup.rotation.x,
        targetRotX,
        lerpFactor
      );

      if (!prefersReduced) {
        ringMesh.rotation.z += delta * 0.16;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      ringGeo.dispose();
      ringMat.dispose();
      bodyGeo.dispose();
      bodyMat.dispose();
      rimGeo.dispose();
      rimMat.dispose();
      clipBoxGeo.dispose();
      clipBoxMat.dispose();
      clipTorusGeo.dispose();
      clipTorusMat.dispose();
      faceGeo.dispose();
      frontTexture.dispose();
      frontMat.dispose();
      backTexture.dispose();
      backMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    setCursorGrabbing(true);
    lastPos.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    hoverPointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    hoverPointer.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

    if (!isDragging.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };

    dragRot.current.y += dx * 0.0095;
    dragRot.current.x = THREE.MathUtils.clamp(
      dragRot.current.x + dy * 0.006,
      -0.45,
      0.45
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = false;
    setCursorGrabbing(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handlePointerLeave = () => {
    hoverPointer.current = { x: 0, y: 0 };
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 0.22;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      dragRot.current.y -= step;
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      dragRot.current.y += step;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      dragRot.current.x = THREE.MathUtils.clamp(dragRot.current.x - step, -0.45, 0.45);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      dragRot.current.x = THREE.MathUtils.clamp(dragRot.current.x + step, -0.45, 0.45);
    }
  };

  return (
    <div
      ref={containerRef}
      role="region"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      style={{ touchAction: 'pan-y' }}
      className={`relative h-[400px] w-full rounded-2xl select-none sm:h-[480px] lg:h-[520px] ${
        cursorGrabbing ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      aria-label="Kartu Identitas 3D Ahmad Fauzi yang dapat diputar dengan mouse atau tombol panah"
    />
  );
}