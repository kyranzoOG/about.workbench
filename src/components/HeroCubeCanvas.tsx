import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { isConfiguredValue, workbenchConfig } from '../config/workbenchConfig';

interface HeroCubeCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _vecC = new THREE.Vector3();
const _edge1 = new THREE.Vector3();
const _edge2 = new THREE.Vector3();
const _normal = new THREE.Vector3();

function ensureSixCubeFaceGroups(sourceGeo: THREE.BufferGeometry): THREE.BufferGeometry {
  const nonIndexed = sourceGeo.index ? sourceGeo.toNonIndexed() : sourceGeo.clone();
  const posAttr = nonIndexed.getAttribute('position');
  if (!posAttr) return nonIndexed;

  if (!nonIndexed.getAttribute('normal')) {
    nonIndexed.computeVertexNormals();
  }
  const normAttr = nonIndexed.getAttribute('normal');
  const uvAttr = nonIndexed.getAttribute('uv');

  nonIndexed.computeBoundingBox();
  const bbox =
    nonIndexed.boundingBox ??
    new THREE.Box3(new THREE.Vector3(-1, -1, -1), new THREE.Vector3(1, 1, 1));
  const size = new THREE.Vector3();
  bbox.getSize(size);
  const safeSizeX = size.x > 1e-5 ? size.x : 1;
  const safeSizeY = size.y > 1e-5 ? size.y : 1;
  const safeSizeZ = size.z > 1e-5 ? size.z : 1;

  const triCount = Math.floor(posAttr.count / 3);
  const buckets: number[][] = [[], [], [], [], [], []];

  for (let t = 0; t < triCount; t++) {
    const i0 = t * 3;
    _vecA.fromBufferAttribute(posAttr, i0);
    _vecB.fromBufferAttribute(posAttr, i0 + 1);
    _vecC.fromBufferAttribute(posAttr, i0 + 2);

    _edge1.subVectors(_vecB, _vecA);
    _edge2.subVectors(_vecC, _vecA);
    _normal.crossVectors(_edge1, _edge2);

    if (_normal.lengthSq() < 1e-10 && normAttr) {
      _normal.fromBufferAttribute(normAttr, i0);
    }

    const ax = Math.abs(_normal.x);
    const ay = Math.abs(_normal.y);
    const az = Math.abs(_normal.z);

    let faceIdx = 4;
    if (ax >= ay && ax >= az) {
      faceIdx = _normal.x >= 0 ? 0 : 1;
    } else if (ay >= ax && ay >= az) {
      faceIdx = _normal.y >= 0 ? 2 : 3;
    } else {
      faceIdx = _normal.z >= 0 ? 4 : 5;
    }
    buckets[faceIdx].push(t);
  }

  const totalVerts = triCount * 3;
  const newPos = new Float32Array(totalVerts * 3);
  const newNorm = new Float32Array(totalVerts * 3);
  const newUv = new Float32Array(totalVerts * 2);

  const rebuilt = new THREE.BufferGeometry();
  rebuilt.clearGroups();

  let writeVert = 0;
  for (let faceIdx = 0; faceIdx < 6; faceIdx++) {
    const faceTris = buckets[faceIdx];
    const startVert = writeVert;

    for (let k = 0; k < faceTris.length; k++) {
      const t = faceTris[k];
      for (let v = 0; v < 3; v++) {
        const srcIdx = t * 3 + v;
        const dstIdx = writeVert;

        const px = posAttr.getX(srcIdx);
        const py = posAttr.getY(srcIdx);
        const pz = posAttr.getZ(srcIdx);
        newPos[dstIdx * 3] = px;
        newPos[dstIdx * 3 + 1] = py;
        newPos[dstIdx * 3 + 2] = pz;

        if (normAttr) {
          newNorm[dstIdx * 3] = normAttr.getX(srcIdx);
          newNorm[dstIdx * 3 + 1] = normAttr.getY(srcIdx);
          newNorm[dstIdx * 3 + 2] = normAttr.getZ(srcIdx);
        }

        if (uvAttr) {
          newUv[dstIdx * 2] = uvAttr.getX(srcIdx);
          newUv[dstIdx * 2 + 1] = uvAttr.getY(srcIdx);
        } else {
          const nx = (px - bbox.min.x) / safeSizeX;
          const ny = (py - bbox.min.y) / safeSizeY;
          const nz = (pz - bbox.min.z) / safeSizeZ;
          let u = 0;
          let vv = 0;
          if (faceIdx === 0) {
            u = 1 - nz;
            vv = ny;
          } else if (faceIdx === 1) {
            u = nz;
            vv = ny;
          } else if (faceIdx === 2) {
            u = nx;
            vv = 1 - nz;
          } else if (faceIdx === 3) {
            u = nx;
            vv = nz;
          } else if (faceIdx === 4) {
            u = nx;
            vv = ny;
          } else {
            u = 1 - nx;
            vv = ny;
          }
          newUv[dstIdx * 2] = u;
          newUv[dstIdx * 2 + 1] = vv;
        }

        writeVert++;
      }
    }

    const vertCount = writeVert - startVert;
    if (vertCount > 0) {
      rebuilt.addGroup(startVert, vertCount, faceIdx);
    }
  }

  rebuilt.setAttribute('position', new THREE.BufferAttribute(newPos, 3));
  rebuilt.setAttribute('normal', new THREE.BufferAttribute(newNorm, 3));
  rebuilt.setAttribute('uv', new THREE.BufferAttribute(newUv, 2));
  if (!normAttr) {
    rebuilt.computeVertexNormals();
  }
  return rebuilt;
}

export function HeroCubeCanvas({ scrollProgressRef, reducedMotion }: HeroCubeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglStatus, setWebglStatus] = useState<'ready' | 'context-lost' | 'unavailable'>('ready');

  useEffect(() => {
    const mountEl = containerRef.current;
    if (!mountEl) return;

    let disposed = false;
    let frameId = 0;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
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
      setWebglStatus('unavailable');
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'pan-y';
    mountEl.innerHTML = '';
    mountEl.appendChild(canvas);

    const scene = new THREE.Scene();

    const width = mountEl.clientWidth || 360;
    const height = mountEl.clientHeight || 360;
    // Camera pulled back to z = 7.4 so diagonal cube corners never clip during full 3D rotation
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.12, 7.4);

    // Pure diffuse matte lighting (no environment map or specular reflections)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.78);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.55);
    keyLight.position.set(4, 5, 4.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.25);
    fillLight.position.set(-4, -2, 3);
    scene.add(fillLight);

    const cubeRig = new THREE.Group();
    cubeRig.rotation.set(0.36, -0.58, 0.05);
    scene.add(cubeRig);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];
    const texturesToDispose: THREE.Texture[] = [];

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const fallbackFaceTones = [0x1c2019, 0x161913, 0x21261c, 0x121510, 0x1e231a, 0x151812];

    const loadImageElement = (src: string): Promise<HTMLImageElement> =>
      new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = (err) => reject(err);
        img.src = src;
      });

    const configurePixelTexture = (tex: THREE.Texture) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      if (workbenchConfig.cube.crispPixelTextures) {
        tex.magFilter = THREE.NearestFilter;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
      } else {
        tex.magFilter = THREE.LinearFilter;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
      }
      tex.needsUpdate = true;
    };

    const faceMaterials: THREE.MeshLambertMaterial[] = workbenchConfig.cube.faceTextures.map(
      (facePath, index) => {
        const hasBase = isConfiguredValue(workbenchConfig.cube.baseTexture);
        const hasFace = isConfiguredValue(facePath);
        const isConfigured = hasBase || hasFace;

        const mat = new THREE.MeshLambertMaterial({
          color: isConfigured ? 0xffffff : fallbackFaceTones[index % fallbackFaceTones.length],
        });

        materialsToDispose.push(mat);
        return mat;
      },
    );

    // Load base texture once and composite each face override cleanly on top
    (async () => {
      const basePath = workbenchConfig.cube.baseTexture;
      let baseImg: HTMLImageElement | null = null;
      if (isConfiguredValue(basePath)) {
        try {
          baseImg = await loadImageElement(basePath);
        } catch {
          baseImg = null;
        }
      }

      if (disposed) return;

      await Promise.all(
        workbenchConfig.cube.faceTextures.map(async (facePath, index) => {
          const mat = faceMaterials[index];
          const hasFace = isConfiguredValue(facePath);
          const sameAsBase = hasFace && facePath === basePath;

          let overlayImg: HTMLImageElement | null = null;
          if (hasFace && !sameAsBase) {
            try {
              overlayImg = await loadImageElement(facePath);
            } catch {
              overlayImg = null;
            }
          }

          if (disposed) return;

          if (!baseImg && !overlayImg) {
            mat.color.setHex(fallbackFaceTones[index % fallbackFaceTones.length]);
            mat.needsUpdate = true;
            return;
          }

          const srcWidth = overlayImg?.naturalWidth || baseImg?.naturalWidth || 64;
          const srcHeight = overlayImg?.naturalHeight || baseImg?.naturalHeight || 64;
          // Upscale cleanly with nearest-neighbor when crispPixelTextures is enabled
          const scale = workbenchConfig.cube.crispPixelTextures
            ? Math.max(1, Math.floor(512 / Math.max(srcWidth, srcHeight)))
            : 1;

          const offscreen = document.createElement('canvas');
          offscreen.width = srcWidth * scale;
          offscreen.height = srcHeight * scale;
          const ctx = offscreen.getContext('2d');

          if (!ctx) return;

          ctx.imageSmoothingEnabled = !workbenchConfig.cube.crispPixelTextures;

          if (baseImg) {
            ctx.drawImage(baseImg, 0, 0, offscreen.width, offscreen.height);
          }
          if (overlayImg) {
            ctx.drawImage(overlayImg, 0, 0, offscreen.width, offscreen.height);
          }

          const canvasTex = new THREE.CanvasTexture(offscreen);
          configurePixelTexture(canvasTex);
          texturesToDispose.push(canvasTex);

          mat.color.setHex(0xffffff);
          mat.map = canvasTex;
          mat.needsUpdate = true;
        }),
      );
    })();

    const buildSimpleCube = () => {
      // Clean crafting-table-style 6-sided cube with zero green border wireframe
      const boxGeo = new THREE.BoxGeometry(2.05, 2.05, 2.05);
      geometriesToDispose.push(boxGeo);
      const cubeMesh = new THREE.Mesh(boxGeo, faceMaterials);
      cubeRig.add(cubeMesh);
    };

    if (isConfiguredValue(workbenchConfig.cube.objModelPath)) {
      const objLoader = new OBJLoader();
      objLoader.load(
        workbenchConfig.cube.objModelPath,
        (loadedGroup) => {
          if (disposed) return;

          const box = new THREE.Box3().setFromObject(loadedGroup);
          const center = box.getCenter(new THREE.Vector3());
          const size = box.getSize(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          const targetScale = 2.05 / maxDim;

          loadedGroup.position.sub(center.multiplyScalar(targetScale));
          loadedGroup.scale.setScalar(targetScale);

          const childMeshes: THREE.Mesh[] = [];
          loadedGroup.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              childMeshes.push(child as THREE.Mesh);
            }
          });

          if (childMeshes.length === 6) {
            childMeshes.forEach((mesh, idx) => {
              mesh.material = faceMaterials[idx];
            });
          } else {
            childMeshes.forEach((mesh) => {
              if (mesh.geometry.groups.length === 6) {
                mesh.material = faceMaterials;
              } else {
                const groupedGeo = ensureSixCubeFaceGroups(mesh.geometry);
                mesh.geometry.dispose();
                mesh.geometry = groupedGeo;
                geometriesToDispose.push(groupedGeo);
                mesh.material = faceMaterials;
              }
            });
          }

          cubeRig.add(loadedGroup);
        },
        undefined,
        () => {
          if (!disposed) buildSimpleCube();
        },
      );
    } else {
      buildSimpleCube();
    }

    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let lastClientX = 0;
    let lastClientY = 0;
    let dragYawOffset = 0;
    let dragPitchOffset = 0;
    let currentYawOffset = 0;
    let currentPitchOffset = 0;
    let currentHoverX = 0;
    let currentHoverY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      }
      if (isDragging) {
        const dx = e.clientX - lastClientX;
        const dy = e.clientY - lastClientY;
        dragYawOffset += dx * 0.0085;
        dragPitchOffset = THREE.MathUtils.clamp(dragPitchOffset + dy * 0.0085, -1.1, 1.1);
        lastClientX = e.clientX;
        lastClientY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
      isDragging = false;
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    const handleResize = () => {
      if (!mountEl || disposed) return;
      const w = mountEl.clientWidth || 360;
      const h = mountEl.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mountEl);
    handleResize();

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglStatus('context-lost');
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };

    const onContextRestored = () => {
      setWebglStatus('ready');
      tick();
    };

    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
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
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!reducedMotion) {
        elapsed += delta;
      }

      const scrollFactor = scrollProgressRef.current;

      currentYawOffset = THREE.MathUtils.damp(currentYawOffset, dragYawOffset, 6, delta);
      currentPitchOffset = THREE.MathUtils.damp(currentPitchOffset, dragPitchOffset, 6, delta);
      currentHoverX = THREE.MathUtils.damp(currentHoverX, pointerX * 0.24, 5, delta);
      currentHoverY = THREE.MathUtils.damp(currentHoverY, pointerY * 0.18, 5, delta);

      const autoSpin = reducedMotion ? 0 : elapsed * 0.24;
      const floatY = reducedMotion ? 0 : Math.sin(elapsed * 1.1) * 0.06;

      cubeRig.position.y = floatY;
      cubeRig.rotation.y = -0.58 + autoSpin + currentYawOffset + currentHoverX + scrollFactor * Math.PI * 0.7;
      cubeRig.rotation.x = 0.36 + currentPitchOffset + currentHoverY + scrollFactor * 0.4;
      cubeRig.rotation.z = 0.05;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();

      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      texturesToDispose.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [reducedMotion, scrollProgressRef]);

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {webglStatus === 'unavailable' ? (
        <div className="wb-glass flex h-full w-full items-center justify-center rounded-2xl p-6 text-center">
          <p className="font-mono text-xs text-[#BEF264]">{workbenchConfig.cube.objModelPath}</p>
        </div>
      ) : (
        <div
          ref={containerRef}
          aria-label="Interactive 3D Workbench cube. Drag to rotate."
          className="h-full w-full cursor-grab active:cursor-grabbing"
        />
      )}
    </div>
  );
}
