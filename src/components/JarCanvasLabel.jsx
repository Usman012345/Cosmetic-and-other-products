import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';

const JAR_ASPECT = 630 / 1013;
const CYL_TOP = 0.27;
const CYL_BOT = 0.87;
const CYL_WIDTH = 0.885;
const CYL_CURV = (3 * Math.PI) / 180;
const GAP_LABEL = 0.09;
const BASE_U_OFFSET = 182 / 360;

let sharedEngine = null;
const textureCache = new Map();
const renderedFrameCache = new Map();

function getSharedEngine() {
  if (sharedEngine) return sharedEngine;
  try {
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(1);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      -JAR_ASPECT / 2,
      JAR_ASPECT / 2,
      0.5,
      -0.5,
      0.01,
      10
    );
    camera.position.set(0, 0, 5);

    const ambient = new THREE.AmbientLight(0xffffff, 0.89);
    scene.add(ambient);

    const spot = new THREE.SpotLight(0xffffff, 2.9, 6, Math.PI / 4, 0.7, 1.2);
    spot.position.set(-1, 0.5, 0.6);
    scene.add(spot);

    const points = [];
    const radius = (CYL_WIDTH * JAR_ASPECT) / 2;
    const cylHeight = CYL_BOT - CYL_TOP;
    for (let i = 0; i <= 16; i += 1) {
      const y = (i / 16 - 0.5) * cylHeight;
      points.push(new THREE.Vector2(radius, y));
    }
    const geometry = new THREE.LatheGeometry(points, 128);

    const uniforms = {
      uOffset: { value: BASE_U_OFFSET },
      uGap: { value: GAP_LABEL },
    };

    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      side: THREE.FrontSide,
      roughness: 0.72,
      metalness: 0,
      transparent: true,
    });

    material.onBeforeCompile = (shader) => {
      shader.uniforms.uOffset = uniforms.uOffset;
      shader.uniforms.uGap = uniforms.uGap;

      shader.fragmentShader = `
        uniform float uOffset;
        uniform float uGap;
      \n${shader.fragmentShader}`;

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
        #ifdef USE_MAP
          float _u = fract(vMapUv.x + uOffset);
          if (_u >= 1.0 - uGap) discard;
          float _r = _u / max(1.0 - uGap, 0.001);
          vec4 sampledDiffuseColor = texture2D( map, vec2(_r, vMapUv.y) );
          diffuseColor *= sampledDiffuseColor;
        #endif
        `
      );
    };

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = 0.5 - (CYL_TOP + CYL_BOT) / 2;
    mesh.rotation.x = CYL_CURV;
    scene.add(mesh);

    sharedEngine = {
      renderer,
      scene,
      camera,
      material,
      uniforms,
      lastWidth: 0,
      lastHeight: 0,
      hasMap: false,
    };
    return sharedEngine;
  } catch (err) {
    console.warn('WebGL jar label renderer unavailable:', err);
    return null;
  }
}

export function clearLabelCaches() {
  textureCache.forEach((promise) => {
    promise
      .then((tex) => {
        if (tex && typeof tex.dispose === 'function') tex.dispose();
      })
      .catch(() => {});
  });
  textureCache.clear();
  renderedFrameCache.clear();
}

function findCachedStaticFrame(labelUrl, width, height) {
  const exactKey = `${labelUrl}|${width}x${height}`;
  if (renderedFrameCache.has(exactKey)) {
    return { frame: renderedFrameCache.get(exactKey), exact: true };
  }
  const prefix = `${labelUrl}|`;
  for (const [key, frame] of renderedFrameCache.entries()) {
    if (key.startsWith(prefix)) {
      return { frame, exact: false };
    }
  }
  return null;
}

export function preloadLabelTexture(url) {
  if (!url) return Promise.resolve(null);
  if (textureCache.has(url)) return textureCache.get(url);

  const promise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => {
      const tex = new THREE.Texture(img);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.needsUpdate = true;
      resolve(tex);
    };
    img.onerror = () => {
      textureCache.delete(url);
      resolve(null);
    };
    img.src = url;
  });

  textureCache.set(url, promise);
  return promise;
}

function renderTextureToCanvas(canvas, texture, labelUrl, width, height, spinValue) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isStaticFrame = Math.abs(spinValue) < 0.0005;
  const cacheKey = `${labelUrl}|${width}x${height}`;

  if (isStaticFrame && renderedFrameCache.has(cacheKey)) {
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(renderedFrameCache.get(cacheKey), 0, 0, width, height);
    return;
  }

  const engine = getSharedEngine();
  if (!engine) return;

  const { renderer, scene, camera, material, uniforms } = engine;
  if (engine.lastWidth !== width || engine.lastHeight !== height) {
    renderer.setSize(width, height, false);
    engine.lastWidth = width;
    engine.lastHeight = height;
  }

  material.map = texture;
  if (!engine.hasMap) {
    material.needsUpdate = true;
    engine.hasMap = true;
  }
  uniforms.uOffset.value = BASE_U_OFFSET + spinValue;

  renderer.render(scene, camera);

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(renderer.domElement, 0, 0, width, height);

  if (isStaticFrame && typeof document !== 'undefined') {
    const snapshot = document.createElement('canvas');
    snapshot.width = width;
    snapshot.height = height;
    const snapCtx = snapshot.getContext('2d');
    if (snapCtx) {
      snapCtx.drawImage(renderer.domElement, 0, 0, width, height);
      // Keep cache bounded
      if (renderedFrameCache.size > 40) {
        const firstKey = renderedFrameCache.keys().next().value;
        renderedFrameCache.delete(firstKey);
      }
      renderedFrameCache.set(cacheKey, snapshot);
    }
  }
}

/**
 * Renders the cylindrical curved jar label via Three.js onto a 2D `<canvas>`
 * using a custom cylindrical label shader & lighting pipeline.
 * Supports imperative `ref.setSpin(value)` updates at 60fps without React re-renders.
 */
export const JarCanvasLabel = forwardRef(function JarCanvasLabel(
  {
    product,
    className = 'jar-slider__label',
    width = 299,
    height = 481,
    spin = 0,
  },
  ref
) {
  const canvasRef = useRef(null);
  const textureRef = useRef(null);
  const spinRef = useRef(spin);
  const pendingSpinRef = useRef(null);
  const rafRef = useRef(0);
  const labelUrl = product?.jarLabelImage;

  useImperativeHandle(
    ref,
    () => ({
      setSpin(nextSpin) {
        if (Math.abs(nextSpin - spinRef.current) < 0.001) return;
        pendingSpinRef.current = nextSpin;
        if (rafRef.current) return;

        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = 0;
          const targetSpin = pendingSpinRef.current;
          pendingSpinRef.current = null;
          if (targetSpin === null) return;
          spinRef.current = targetSpin;

          const canvas = canvasRef.current;
          const texture = textureRef.current;
          if (!canvas || !texture || !labelUrl) return;
          renderTextureToCanvas(canvas, texture, labelUrl, width, height, targetSpin);
        });
      },
    }),
    [labelUrl, width, height]
  );

  useEffect(() => {
    let active = true;
    const canvas = canvasRef.current;
    textureRef.current = null;
    spinRef.current = spin;

    if (!canvas) return undefined;

    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!labelUrl) {
      if (ctx) ctx.clearRect(0, 0, width, height);
      return undefined;
    }

    // Fast path: paint immediately from exact or cross-size cached static bitmap,
    // or ALWAYS clear the canvas so a previous bottle's label never bleeds through.
    const cached = Math.abs(spin) < 0.0005 ? findCachedStaticFrame(labelUrl, width, height) : null;
    if (ctx) {
      ctx.clearRect(0, 0, width, height);
      if (cached?.frame) {
        ctx.drawImage(cached.frame, 0, 0, width, height);
      }
    }

    preloadLabelTexture(labelUrl).then((texture) => {
      if (!active || !texture) return;
      textureRef.current = texture;
      // If we already painted an exact static frame and spin hasn't changed, skip redundant WebGL render
      if (cached?.exact && Math.abs(spinRef.current) < 0.0005) return;
      renderTextureToCanvas(canvas, texture, labelUrl, width, height, spinRef.current);
    });

    return () => {
      active = false;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [labelUrl, width, height, spin]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      width={width}
      height={height}
      data-jar-canvas=""
      aria-hidden="true"
    />
  );
});
