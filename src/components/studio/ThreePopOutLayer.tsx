import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { THEME_PRESETS } from '../../data/themePresets';
import { createTransparentCutoutCanvas } from '../../lib/alphaCutout';
import type { CustomOverlayMode, ParticleEffect, ThemePresetId } from '../../types/theme';

export interface ThreePopOutHandle {
  captureTransparentPng: () => string | null;
}

interface ThreePopOutLayerProps {
  presetId: ThemePresetId;
  accentColor: string;
  popOutDepth: number;
  scale: number;
  offsetX: number;
  offsetY: number;
  tiltX: number;
  tiltY: number;
  particleDensity: number;
  particleEffect: ParticleEffect;
  autoFloat: boolean;
  isOverApps: boolean;
  customOverlayDataUrl: string | null;
  customOverlayMode: CustomOverlayMode;
  customOverlayBlendDark: boolean;
}

export const ThreePopOutLayer = React.forwardRef<ThreePopOutHandle, ThreePopOutLayerProps>(
  function ThreePopOutLayer(
    {
      presetId,
      accentColor,
      popOutDepth,
      scale,
      offsetX,
      offsetY,
      tiltX,
      tiltY,
      particleDensity,
      particleEffect,
      autoFloat,
      isOverApps,
      customOverlayDataUrl,
      customOverlayMode,
      customOverlayBlendDark,
    },
    ref
  ) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const cutoutCanvasRef = useRef<HTMLCanvasElement | null>(null);
    const [cutoutUrlFallback, setCutoutUrlFallback] = useState<string | null>(null);
    const [webglFailed, setWebglFailed] = useState(false);

    const preset = THEME_PRESETS.find((p) => p.id === presetId) || THEME_PRESETS[0];

    const paramsRef = useRef({
      popOutDepth,
      scale,
      offsetX,
      offsetY,
      tiltX,
      tiltY,
      particleDensity,
      particleEffect,
      autoFloat,
      accentColor,
    });
    paramsRef.current = {
      popOutDepth,
      scale,
      offsetX,
      offsetY,
      tiltX,
      tiltY,
      particleDensity,
      particleEffect,
      autoFloat,
      accentColor,
    };

    useImperativeHandle(ref, () => ({
      captureTransparentPng: () => {
        if (customOverlayDataUrl) return customOverlayDataUrl;
        if (cutoutCanvasRef.current) {
          try {
            return cutoutCanvasRef.current.toDataURL('image/png');
          } catch {
            // fallback below
          }
        }
        return cutoutUrlFallback;
      },
    }));

    useEffect(() => {
      if (customOverlayDataUrl) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      let disposed = false;
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          preserveDrawingBuffer: true,
          powerPreference: 'high-performance',
        });
      } catch {
        setWebglFailed(true);
        return;
      }

      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 4.9);

      const subjectGroup = new THREE.Group();
      scene.add(subjectGroup);

      // Soft Colored Rim Aura Ring behind the realistic character
      const haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(accentColor),
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const haloGeo = new THREE.RingGeometry(0.86, 0.9, 64);
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.position.set(0, 0.2, -0.35);
      subjectGroup.add(haloMesh);

      // Placeholder plane updated once border-flood alpha cutout completes
      let planeGeo: THREE.PlaneGeometry | null = null;
      let planeMat: THREE.MeshBasicMaterial | null = null;
      let planeTex: THREE.CanvasTexture | null = null;
      let charMesh: THREE.Mesh | null = null;

      void createTransparentCutoutCanvas(preset.characterImageUrl, 26)
        .then((cutoutCanvas) => {
          if (disposed) return;
          cutoutCanvasRef.current = cutoutCanvas;
          try {
            setCutoutUrlFallback(cutoutCanvas.toDataURL('image/png'));
          } catch {
            // ignore
          }

          const aspect = cutoutCanvas.width / Math.max(1, cutoutCanvas.height);
          const heightWorld = 2.65;
          const widthWorld = heightWorld * aspect;

          planeTex = new THREE.CanvasTexture(cutoutCanvas);
          planeTex.colorSpace = THREE.SRGBColorSpace;
          planeTex.minFilter = THREE.LinearFilter;
          planeTex.magFilter = THREE.LinearFilter;
          planeTex.needsUpdate = true;

          planeGeo = new THREE.PlaneGeometry(widthWorld, heightWorld, 16, 16);
          // Subtle 3D curvature so the bust feels sculptural when tilted!
          const pos = planeGeo.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const px = pos.getX(i) / (widthWorld * 0.5);
            const py = pos.getY(i) / (heightWorld * 0.5);
            const bulge = Math.max(0, 1 - (px * px * 0.55 + py * py * 0.35)) * 0.22;
            pos.setZ(i, bulge);
          }
          planeGeo.computeVertexNormals();

          planeMat = new THREE.MeshBasicMaterial({
            map: planeTex,
            transparent: true,
            alphaTest: 0.02,
            side: THREE.DoubleSide,
          });

          charMesh = new THREE.Mesh(planeGeo, planeMat);
          charMesh.position.set(0, -0.05, 0.15);
          subjectGroup.add(charMesh);
        })
        .catch(() => {
          if (!disposed) setWebglFailed(true);
        });

      // 3D Particle System passing in front of & around the character
      const maxParticles = 96;
      const positions = new Float32Array(maxParticles * 3);
      const speeds = new Float32Array(maxParticles);
      for (let i = 0; i < maxParticles; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 3.1;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 4.2;
        positions[i * 3 + 2] = Math.random() * 1.6 - 0.2;
        speeds[i] = 0.22 + Math.random() * 0.58;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: new THREE.Color(accentColor),
        size: 0.042,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      const resizeObserver = new ResizeObserver(() => {
        const parent = canvas.parentElement;
        if (!parent) return;
        const w = Math.max(parent.clientWidth, 10);
        const h = Math.max(parent.clientHeight, 10);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      });
      if (canvas.parentElement) {
        resizeObserver.observe(canvas.parentElement);
      }

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setWebglFailed(true);
      };
      const onContextRestored = () => {
        setWebglFailed(false);
      };
      canvas.addEventListener('webglcontextlost', onContextLost);
      canvas.addEventListener('webglcontextrestored', onContextRestored);

      let frameId = 0;
      let elapsed = 0;
      let lastTime = performance.now();
      let smoothRotX = 0;
      let smoothRotY = 0;

      const animate = (now: number) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        elapsed += dt;

        const p = paramsRef.current;
        const liveColor = new THREE.Color(p.accentColor);
        haloMat.color.copy(liveColor);
        particleMat.color.copy(
          p.particleEffect === 'websilk' ? new THREE.Color(0xf8fafc) : liveColor
        );
        particleMat.size = p.particleEffect === 'sparks' ? 0.052 : 0.038;

        const targetRotY = p.tiltX * 0.34 + (p.autoFloat ? Math.sin(elapsed * 0.85) * 0.075 : 0);
        const targetRotX = -p.tiltY * 0.22 + (p.autoFloat ? Math.cos(elapsed * 0.7) * 0.04 : 0);
        smoothRotY += (targetRotY - smoothRotY) * 0.1;
        smoothRotX += (targetRotX - smoothRotX) * 0.1;

        subjectGroup.rotation.y = smoothRotY;
        subjectGroup.rotation.x = smoothRotX;

        const floatY = p.autoFloat ? Math.sin(elapsed * 1.35) * 0.045 : 0;
        subjectGroup.position.set(p.offsetX * 0.015, -p.offsetY * 0.015 + floatY, 0);
        subjectGroup.scale.setScalar(p.scale);

        const targetCamZ = 5.15 - (p.popOutDepth / 100) * 0.85;
        camera.position.z += (targetCamZ - camera.position.z) * 0.12;

        const activeCount = Math.round((p.particleDensity / 100) * maxParticles);
        particleGeo.setDrawRange(0, activeCount);
        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < activeCount; i++) {
          const dir = p.particleEffect === 'websilk' ? -0.45 : 1;
          let py = posAttr.getY(i) + speeds[i] * dir * dt * (p.autoFloat ? 1 : 0.25);
          if (py > 2.1) py = -2.1;
          if (py < -2.1) py = 2.1;
          posAttr.setY(i, py);
        }
        posAttr.needsUpdate = true;

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animate);
      };

      frameId = requestAnimationFrame(animate);

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        resizeObserver.disconnect();
        canvas.removeEventListener('webglcontextlost', onContextLost);
        canvas.removeEventListener('webglcontextrestored', onContextRestored);
        haloGeo.dispose();
        haloMat.dispose();
        planeGeo?.dispose();
        planeMat?.dispose();
        planeTex?.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        renderer.dispose();
      };
    }, [preset.characterImageUrl, customOverlayDataUrl]);

    const [customCutoutUrl, setCustomCutoutUrl] = useState<string | null>(null);

    useEffect(() => {
      let cancelled = false;
      if (!customOverlayDataUrl || !customOverlayBlendDark || customOverlayMode !== 'cutout') {
        setCustomCutoutUrl(null);
        return;
      }
      void createTransparentCutoutCanvas(customOverlayDataUrl, 28)
        .then((c) => {
          if (!cancelled) {
            setCustomCutoutUrl(c.toDataURL('image/png'));
          }
        })
        .catch(() => {
          if (!cancelled) setCustomCutoutUrl(null);
        });
      return () => {
        cancelled = true;
      };
    }, [customOverlayDataUrl, customOverlayBlendDark, customOverlayMode]);

    // Custom Uploaded Photo Overlay Mode
    if (customOverlayDataUrl) {
      const displaySrc = customCutoutUrl || customOverlayDataUrl;
      const useScreenFallback = customOverlayBlendDark && !customCutoutUrl;
      return (
        <div
          className={`absolute inset-0 pointer-events-none flex items-center justify-center ${
            isOverApps ? 'z-30' : 'z-10'
          }`}
          style={{
            transform: `translateZ(${isOverApps ? Math.round(popOutDepth * 0.85) : 4}px)`,
          }}
        >
          <div
            className={`transition-transform duration-200 ease-out ${
              customOverlayMode === 'depth-card'
                ? 'w-52 h-72 rounded-3xl overflow-hidden border border-white/25 shadow-[0_24px_55px_rgba(0,0,0,0.9)]'
                : 'w-[86%] h-[78%] flex items-center justify-center'
            }`}
            style={{
              transform: `translate(${offsetX * 1.4 + tiltX * 12}px, ${
                offsetY * 1.4 + tiltY * 12
              }px) scale(${scale}) rotateY(${tiltX * 12}deg) rotateX(${-tiltY * 10}deg)`,
              mixBlendMode: useScreenFallback ? 'screen' : 'normal',
              filter: isOverApps
                ? `drop-shadow(0 ${Math.round(popOutDepth * 0.22)}px ${Math.round(
                    16 + popOutDepth * 0.3
                  )}px rgba(0, 0, 0, 0.9))`
                : 'none',
            }}
          >
            <img
              src={displaySrc}
              alt="Custom 3D overlay subject"
              referrerPolicy="no-referrer"
              className={`w-full h-full ${
                customOverlayMode === 'depth-card' ? 'object-cover' : 'object-contain'
              }`}
            />
          </div>
        </div>
      );
    }

    // Graceful Fallback if WebGL unavailable
    if (webglFailed) {
      return (
        <div
          className={`absolute inset-0 pointer-events-none flex items-center justify-center ${
            isOverApps ? 'z-30' : 'z-10'
          }`}
        >
          <img
            src={cutoutUrlFallback || preset.characterImageUrl}
            alt={preset.name}
            referrerPolicy="no-referrer"
            className="w-[82%] h-auto object-contain"
            style={{
              mixBlendMode: cutoutUrlFallback ? 'normal' : 'screen',
              transform: `scale(${scale}) translate(${offsetX}px, ${offsetY}px)`,
            }}
          />
        </div>
      );
    }

    return (
      <div
        className={`absolute inset-0 pointer-events-none transition-[filter] duration-200 ${
          isOverApps ? 'z-30' : 'z-10'
        }`}
        style={{
          transform: `translateZ(${isOverApps ? Math.round(popOutDepth * 0.85) : 4}px)`,
          filter: isOverApps
            ? `drop-shadow(0 ${Math.round(popOutDepth * 0.24)}px ${Math.round(
                18 + popOutDepth * 0.32
              )}px rgba(0, 0, 0, 0.92))`
            : 'none',
        }}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
    );
  }
);
