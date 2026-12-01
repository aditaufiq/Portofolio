/**
 * InfiniteGallery — galeri 3D "terowongan" berbasis 21st.dev/3d-gallery-photography,
 * disesuaikan untuk dipakai sebagai hero portofolio:
 *  - Tidak membajak scroll halaman: scroll/touch halaman hanya *menambah* kecepatan galeri.
 *  - Tidak ada setState per frame: posisi & tekstur di-update langsung lewat ref (jauh lebih ringan).
 *  - Render dijeda saat hero tidak terlihat (prop `active`).
 *  - Tidak menangkap tombol panah secara global.
 *  - Blur memakai uniform texelSize (aman di WebGL1 & WebGL2).
 *  - Fallback statis untuk perangkat tanpa WebGL.
 */
import type React from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'

export type ImageItem = string | { src: string; alt?: string }

interface FadeSettings {
  fadeIn: { start: number; end: number }
  fadeOut: { start: number; end: number }
}

interface BlurSettings {
  blurIn: { start: number; end: number }
  blurOut: { start: number; end: number }
  maxBlur: number
}

interface InfiniteGalleryProps {
  images: ImageItem[]
  speed?: number
  visibleCount?: number
  fadeSettings?: FadeSettings
  blurSettings?: BlurSettings
  /** false = render dijeda (mis. saat hero di luar layar). */
  active?: boolean
  className?: string
  style?: React.CSSProperties
}

interface PlaneData {
  z: number
  imageIndex: number
  shownIndex: number
  x: number
  y: number
}

const DEPTH_RANGE = 50
const MAX_HORIZONTAL_OFFSET = 8
const MAX_VERTICAL_OFFSET = 8

const createClothMaterial = () =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      map: { value: null },
      texelSize: { value: new THREE.Vector2(1 / 512, 1 / 512) },
      opacity: { value: 1.0 },
      blurAmount: { value: 0.0 },
      scrollForce: { value: 0.0 },
      time: { value: 0.0 },
      isHovered: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      uniform float scrollForce;
      uniform float time;
      uniform float isHovered;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec3 pos = position;

        float curveIntensity = scrollForce * 0.3;
        float distanceFromCenter = length(pos.xy);
        float curve = distanceFromCenter * distanceFromCenter * curveIntensity;

        float ripple1 = sin(pos.x * 2.0 + scrollForce * 3.0) * 0.02;
        float ripple2 = sin(pos.y * 2.5 + scrollForce * 2.0) * 0.015;
        float clothEffect = (ripple1 + ripple2) * abs(curveIntensity) * 2.0;

        float flagWave = 0.0;
        if (isHovered > 0.5) {
          float dampening = smoothstep(-0.5, 0.5, pos.x);
          flagWave = sin(pos.x * 3.0 + time * 8.0) * 0.1 * dampening;
          flagWave += sin(pos.x * 5.0 + time * 12.0) * 0.03 * dampening;
        }

        pos.z -= (curve + clothEffect + flagWave);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D map;
      uniform vec2 texelSize;
      uniform float opacity;
      uniform float blurAmount;
      uniform float scrollForce;
      varying vec2 vUv;

      void main() {
        vec4 color = texture2D(map, vUv);

        if (blurAmount > 0.0) {
          vec4 blurred = vec4(0.0);
          float total = 0.0;
          for (float x = -2.0; x <= 2.0; x += 1.0) {
            for (float y = -2.0; y <= 2.0; y += 1.0) {
              vec2 offset = vec2(x, y) * texelSize * blurAmount;
              float weight = 1.0 / (1.0 + length(vec2(x, y)));
              blurred += texture2D(map, vUv + offset) * weight;
              total += weight;
            }
          }
          color = blurred / total;
        }

        color.rgb += vec3(abs(scrollForce) * 0.005);
        gl_FragColor = vec4(color.rgb, color.a * opacity);
      }
    `,
  })

function rangeValue(t: number, start: number, end: number) {
  return Math.max(0, Math.min(1, (t - start) / (end - start)))
}

function GalleryScene({
  images,
  speed = 1,
  visibleCount = 12,
  fadeSettings,
  blurSettings,
}: Required<Pick<InfiniteGalleryProps, 'fadeSettings' | 'blurSettings'>> &
  Omit<InfiniteGalleryProps, 'className' | 'style' | 'active'>) {
  const normalized = useMemo(
    () => images.map((img) => (typeof img === 'string' ? { src: img, alt: '' } : img)),
    [images],
  )
  const textures = useLoader(THREE.TextureLoader, normalized.map((i) => i.src))

  useEffect(() => {
    textures.forEach((t) => {
      // Shader kustom menulis warna mentah → biarkan tekstur tanpa konversi warna.
      t.colorSpace = THREE.NoColorSpace
      t.anisotropy = 4
      t.needsUpdate = true
    })
  }, [textures])

  const materials = useMemo(
    () => Array.from({ length: visibleCount }, () => createClothMaterial()),
    [visibleCount],
  )
  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials])

  const meshes = useRef<(THREE.Mesh | null)[]>([])
  const velocity = useRef(0)
  const lastInteraction = useRef(0)

  const total = normalized.length

  const planes = useMemo<PlaneData[]>(() => {
    return Array.from({ length: visibleCount }, (_, i) => {
      const hAngle = (i * 2.618) % (Math.PI * 2)
      const vAngle = (i * 1.618 + Math.PI / 3) % (Math.PI * 2)
      const hRadius = (i % 3) * 1.2
      const vRadius = ((i + 1) % 4) * 0.8
      return {
        z: ((DEPTH_RANGE / visibleCount) * i) % DEPTH_RANGE,
        imageIndex: total > 0 ? i % total : 0,
        shownIndex: -1,
        x: (Math.sin(hAngle) * hRadius * MAX_HORIZONTAL_OFFSET) / 3,
        y: (Math.cos(vAngle) * vRadius * MAX_VERTICAL_OFFSET) / 4,
      }
    })
  }, [visibleCount, total])

  // Scroll halaman (mouse, trackpad, touch) mendorong galeri — tanpa preventDefault.
  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const dy = window.scrollY - lastY
      lastY = window.scrollY
      velocity.current += dy * 0.004 * speed
      lastInteraction.current = performance.now()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [speed])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30)
    const now = performance.now()

    // Auto-play lembut bila tidak ada interaksi 1,5 detik terakhir.
    if (now - lastInteraction.current > 1500) velocity.current += 0.3 * dt * speed
    velocity.current *= 0.95
    velocity.current = Math.max(-6, Math.min(6, velocity.current))

    const v = velocity.current
    const time = state.clock.getElapsedTime()
    const imageAdvance = total > 0 ? visibleCount % total || total : 0
    // Layar portrait (HP): rapatkan sebaran horizontal supaya gambar tidak jatuh di luar layar.
    const aspect = state.size.width / Math.max(1, state.size.height)
    const spreadX = aspect < 1 ? Math.max(0.35, aspect * 0.8) : 1

    planes.forEach((plane, i) => {
      let z = plane.z + v * dt * 10
      if (z >= DEPTH_RANGE) {
        const wraps = Math.floor(z / DEPTH_RANGE)
        z -= DEPTH_RANGE * wraps
        plane.imageIndex = (plane.imageIndex + wraps * imageAdvance) % total
      } else if (z < 0) {
        const wraps = Math.ceil(-z / DEPTH_RANGE)
        z += DEPTH_RANGE * wraps
        plane.imageIndex = (((plane.imageIndex - wraps * imageAdvance) % total) + total) % total
      }
      plane.z = z

      const mesh = meshes.current[i]
      const material = materials[i]
      if (!mesh || !material) return

      // Ganti tekstur hanya saat berubah.
      if (plane.shownIndex !== plane.imageIndex) {
        const tex = textures[plane.imageIndex]
        const img = tex?.image as { width: number; height: number } | undefined
        material.uniforms.map.value = tex
        if (img?.width) {
          const aspect = img.width / img.height
          mesh.scale.set(aspect > 1 ? 2 * aspect : 2, aspect > 1 ? 2 : 2 / aspect, 1)
          material.uniforms.texelSize.value.set(1 / img.width, 1 / img.height)
        }
        plane.shownIndex = plane.imageIndex
      }

      mesh.position.set(plane.x * spreadX, plane.y, z - DEPTH_RANGE / 2)

      const t = z / DEPTH_RANGE
      let opacity = 1
      if (t < fadeSettings.fadeIn.end) opacity = rangeValue(t, fadeSettings.fadeIn.start, fadeSettings.fadeIn.end)
      else if (t > fadeSettings.fadeOut.start)
        opacity = 1 - rangeValue(t, fadeSettings.fadeOut.start, fadeSettings.fadeOut.end)

      let blur = 0
      if (t < blurSettings.blurIn.end) blur = blurSettings.maxBlur * (1 - rangeValue(t, blurSettings.blurIn.start, blurSettings.blurIn.end))
      else if (t > blurSettings.blurOut.start)
        blur = blurSettings.maxBlur * rangeValue(t, blurSettings.blurOut.start, blurSettings.blurOut.end)

      material.uniforms.opacity.value = opacity
      material.uniforms.blurAmount.value = blur
      material.uniforms.time.value = time
      material.uniforms.scrollForce.value = v
      mesh.visible = opacity > 0.001
    })
  })

  if (total === 0) return null

  return (
    <>
      {planes.map((_, i) => (
        <mesh
          key={i}
          ref={(m) => {
            meshes.current[i] = m
          }}
          material={materials[i]}
          onPointerEnter={() => (materials[i].uniforms.isHovered.value = 1)}
          onPointerLeave={() => (materials[i].uniforms.isHovered.value = 0)}
        >
          <planeGeometry args={[1, 1, 32, 32]} />
        </mesh>
      ))}
    </>
  )
}

function FallbackGallery({ images }: { images: ImageItem[] }) {
  const normalized = images.map((img) => (typeof img === 'string' ? { src: img, alt: '' } : img))
  return (
    <div className="flex h-full items-center justify-center gap-4 overflow-hidden opacity-60">
      {normalized.slice(0, 3).map((img, i) => (
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          className="h-[55%] w-auto rounded-sm object-cover shadow-2xl"
          style={{ transform: `rotate(${(i - 1) * 6}deg) translateY(${i === 1 ? -4 : 4}%)` }}
        />
      ))}
    </div>
  )
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function InfiniteGallery({
  images,
  speed = 1,
  visibleCount = 12,
  active = true,
  className = 'h-96 w-full',
  style,
  fadeSettings = {
    fadeIn: { start: 0.05, end: 0.25 },
    fadeOut: { start: 0.4, end: 0.43 },
  },
  blurSettings = {
    blurIn: { start: 0.0, end: 0.1 },
    blurOut: { start: 0.4, end: 0.43 },
    maxBlur: 8.0,
  },
}: InfiniteGalleryProps) {
  const [webgl] = useState(hasWebGL)

  if (!webgl) {
    return (
      <div className={className} style={style}>
        <FallbackGallery images={images} />
      </div>
    )
  }

  return (
    <div className={className} style={style}>
      <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 0], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <GalleryScene
          images={images}
          speed={speed}
          visibleCount={visibleCount}
          fadeSettings={fadeSettings}
          blurSettings={blurSettings}
        />
      </Canvas>
    </div>
  )
}
