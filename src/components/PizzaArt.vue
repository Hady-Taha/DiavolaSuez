<script setup>
// رسمة بيتزا من فوق (SVG) بتتولد حسب المكوّنات.
// لو اتبعتت صورة حقيقية في image بتتعرض مكان الرسمة.
import { computed, useId } from 'vue'

const props = defineProps({
  base: { type: String, default: 'tomato' },
  toppings: { type: Array, default: () => [] },
  seed: { type: Number, default: 1 },
  image: { type: String, default: '' },
  detail: { type: Boolean, default: false },
})

const uid = useId()

const BASES = {
  tomato: ['#cf3a22', '#a31f12'],
  cream: ['#f7ecd2', '#e6d2a6'],
  cheese: ['#f6d889', '#e0ae52'],
}

function rng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const f = (n) => n.toFixed(1)

// شكل دائري متعرّج (مقفول وناعم)
function blob(r, cx, cy, radius, wobble, n = 10) {
  const pts = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const d = radius + (r() - 0.5) * 2 * wobble
    pts.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d])
  }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % n]
    const p3 = pts[(i + 2) % n]
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(
      p2[0] - (p3[0] - p1[0]) / 6,
    )} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`
  }
  return d + 'Z'
}

// توزيع عشوائي من غير تداخل
function scatter(r, count, maxR, minDist) {
  const out = []
  for (let tries = 0; out.length < count && tries < count * 40; tries++) {
    const a = r() * Math.PI * 2
    const d = Math.sqrt(r()) * maxR
    const x = Math.cos(a) * d
    const y = Math.sin(a) * d
    if (out.every((p) => Math.hypot(p.x - x, p.y - y) >= minDist)) {
      out.push({ x, y, rot: r() * 360, s: 0.85 + r() * 0.3 })
    }
  }
  return out.map((p) => ({
    ...p,
    t: `translate(${f(p.x)} ${f(p.y)}) rotate(${f(p.rot)}) scale(${p.s.toFixed(2)})`,
  }))
}

function drizzle(r) {
  let d = ''
  let dir = 1
  for (let y = -62; y <= 62; y += 11 + r() * 5) {
    const w = Math.sqrt(72 * 72 - y * y)
    if (!d) {
      d = `M${f(-w)} ${f(y)}`
      continue
    }
    d += `S${f(w * dir * 1.08)} ${f(y - 5)} ${f(w * dir)} ${f(y)}`
    dir *= -1
  }
  return { d, rot: r() * 360 }
}

const SCATTER = {
  pepperoni: [11, 60, 19],
  salami: [8, 58, 23],
  jalapeno: [10, 62, 14],
  mushroom: [10, 62, 15],
  chicken: [13, 62, 14],
  turkey: [9, 60, 18],
  tuna: [10, 62, 15],
  basterma: [8, 58, 20],
  arugula: [14, 64, 10],
  cheddar: [8, 58, 17],
  roquefort: [8, 58, 17],
  oil: [9, 60, 12],
  zaatar: [70, 68, 2],
}

const art = computed(() => {
  const r = rng(props.seed * 7919 + 13)
  const crust = blob(r, 0, 0, 95, 2, 28)
  const sauce = blob(r, 0, 0, 79, 2.4, 24)
  const char = Array.from({ length: 36 }, () => {
    const a = r() * Math.PI * 2
    const d = 84 + r() * 9
    return {
      t: `translate(${f(Math.cos(a) * d)} ${f(Math.sin(a) * d)}) rotate(${f((a * 180) / Math.PI + 90)})`,
      rx: 1.5 + r() * 4.5,
      ry: 0.9 + r() * 2,
      o: 0.3 + r() * 0.5,
    }
  })
  const cheese = scatter(r, props.base === 'tomato' ? 11 : 9, 58, 16).map((p) => ({
    d: blob(r, p.x, p.y, 8.5 + r() * 7, 3, 9),
    spots: Array.from({ length: 3 }, () => ({
      x: p.x + (r() - 0.5) * 12,
      y: p.y + (r() - 0.5) * 12,
      r: 0.8 + r() * 1.6,
    })),
  }))
  const layers = props.toppings.map((type) => {
    if (type === 'ranch' || type === 'diavolaSauce') return { type, ...drizzle(r) }
    const items = scatter(r, ...SCATTER[type])
    if (type === 'cheddar' || type === 'roquefort') {
      items.forEach((p) => (p.d = blob(r, 0, 0, 7 + r() * 4, 2.2, 8)))
    }
    return { type, items }
  })
  return { crust, sauce, char, cheese, layers }
})
</script>

<template>
  <img v-if="image" :src="image" alt="" class="block h-full w-full object-contain" />
  <svg v-else viewBox="-100 -100 200 200" class="block h-full w-full" aria-hidden="true">
    <defs>
      <radialGradient :id="`${uid}-crust`">
        <stop offset="0.72" stop-color="#e9b566" />
        <stop offset="0.9" stop-color="#d2913f" />
        <stop offset="1" stop-color="#a9662a" />
      </radialGradient>
      <radialGradient :id="`${uid}-base`">
        <stop offset="0" :stop-color="BASES[base][0]" />
        <stop offset="1" :stop-color="BASES[base][1]" />
      </radialGradient>
      <radialGradient :id="`${uid}-shade`" cx="0.38" cy="0.34" r="0.75">
        <stop offset="0" stop-color="#fff" stop-opacity="0.12" />
        <stop offset="0.55" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity="0.28" />
      </radialGradient>
      <clipPath :id="`${uid}-clip`"><circle r="77" /></clipPath>
      <filter v-if="detail" :id="`${uid}-rough`" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" :seed="seed" />
        <feDisplacementMap in="SourceGraphic" scale="2.4" />
      </filter>
    </defs>

    <g :filter="detail ? `url(#${uid}-rough)` : null">
      <!-- العجينة والحروق النابوليتانا -->
      <path :d="art.crust" :fill="`url(#${uid}-crust)`" />
      <ellipse
        v-for="(c, i) in art.char"
        :key="i"
        :transform="c.t"
        :rx="c.rx"
        :ry="c.ry"
        fill="#2b160b"
        :opacity="c.o"
      />
      <path :d="art.sauce" :fill="`url(#${uid}-base)`" />

      <!-- الموتزريلا -->
      <g v-for="(c, i) in art.cheese" :key="`m${i}`">
        <path :d="c.d" fill="#fff6e0" stroke="#efd9a8" stroke-width="0.8" opacity="0.96" />
        <circle
          v-for="(s, j) in c.spots"
          :key="j"
          :cx="s.x"
          :cy="s.y"
          :r="s.r"
          fill="#d9a55a"
          opacity="0.45"
        />
      </g>

      <template v-for="layer in art.layers" :key="layer.type">
        <g v-if="layer.type === 'ranch' || layer.type === 'diavolaSauce'" :clip-path="`url(#${uid}-clip)`">
          <path
            :d="layer.d"
            :transform="`rotate(${layer.rot})`"
            fill="none"
            :stroke="layer.type === 'ranch' ? '#fffaf0' : '#f0641e'"
            stroke-width="2"
            stroke-linecap="round"
            opacity="0.92"
          />
        </g>

        <g v-else-if="layer.type === 'pepperoni'">
          <g v-for="(p, i) in layer.items" :key="i" :transform="p.t">
            <circle r="8.6" fill="#a82a1b" stroke="#7a190e" stroke-width="0.9" />
            <circle cx="-2.6" cy="-2" r="1.3" fill="#cb5840" opacity="0.8" />
            <circle cx="3" cy="1.6" r="1" fill="#cb5840" opacity="0.8" />
            <circle cx="-0.6" cy="3.8" r="0.9" fill="#cb5840" opacity="0.8" />
            <path d="M-6.4 -2.6A7 7 0 0 1 -1 -6.8" fill="none" stroke="#f0977b" stroke-width="0.8" opacity="0.6" />
          </g>
        </g>

        <g v-else-if="layer.type === 'salami'">
          <g v-for="(p, i) in layer.items" :key="i" :transform="p.t">
            <circle r="10.5" fill="#b9544a" stroke="#8a322a" stroke-width="1" />
            <circle cx="-4" cy="-3" r="1.3" fill="#f3ddd3" />
            <circle cx="3.5" cy="-4.5" r="1" fill="#f3ddd3" />
            <circle cx="5" cy="2.5" r="1.4" fill="#f3ddd3" />
            <circle cx="-2" cy="4.5" r="1.1" fill="#f3ddd3" />
            <circle cx="0.5" cy="-0.5" r="0.9" fill="#f3ddd3" />
          </g>
        </g>

        <g v-else-if="layer.type === 'jalapeno'">
          <g v-for="(p, i) in layer.items" :key="i" :transform="p.t">
            <circle r="4.6" fill="#b5d36a" stroke="#4f772d" stroke-width="1.7" />
            <circle cx="-1.4" cy="-0.8" r="0.7" fill="#f4edd0" />
            <circle cx="1.5" cy="-0.6" r="0.7" fill="#f4edd0" />
            <circle cx="0" cy="1.6" r="0.7" fill="#f4edd0" />
          </g>
        </g>

        <g v-else-if="layer.type === 'mushroom'">
          <g v-for="(p, i) in layer.items" :key="i" :transform="p.t">
            <path
              d="M-6.5 0C-6.5 -6.5 6.5 -6.5 6.5 0C4.5 1.3 1.8 1 1.6 1.5L1.8 5.2C1.8 6.6 -1.8 6.6 -1.8 5.2L-1.6 1.5C-1.8 1 -4.5 1.3 -6.5 0Z"
              fill="#eee3cc"
              stroke="#a48862"
              stroke-width="0.7"
            />
            <path d="M-4.5 -0.6C-2 -1.6 2 -1.6 4.5 -0.6" fill="none" stroke="#bfa27a" stroke-width="0.7" />
          </g>
        </g>

        <g v-else-if="layer.type === 'chicken'">
          <g v-for="(p, i) in layer.items" :key="i" :transform="p.t">
            <path
              d="M-5 -3L3 -4.6L5.6 1L-1 4.6L-5.6 2Z"
              fill="#ecbf74"
              stroke="#b0752f"
              stroke-width="0.8"
              stroke-linejoin="round"
            />
            <path d="M-3 -1.2L3 -2.6M-3 1.6L3.6 0" stroke="#8a5522" stroke-width="0.8" opacity="0.55" />
          </g>
        </g>

        <g v-else-if="layer.type === 'turkey'">
          <g v-for="(p, i) in layer.items" :key="i" :transform="p.t">
            <rect x="-6.5" y="-5.5" width="13" height="11" rx="2.6" fill="#dd9489" stroke="#8f4a3e" stroke-width="1.2" />
            <path d="M-4 -2.5C-1 -3.5 2 -1 4 -2.5M-4 1.5C-1 0.5 2 3 4 1.5" fill="none" stroke="#efb8ae" stroke-width="0.8" />
          </g>
        </g>

        <g v-else-if="layer.type === 'tuna'">
          <g v-for="(p, i) in layer.items" :key="i" :transform="p.t">
            <ellipse cx="-2.2" cy="-1" rx="3.6" ry="2.2" fill="#dcbf9f" />
            <ellipse cx="2" cy="-1.6" rx="3" ry="1.9" fill="#c9a583" />
            <ellipse cx="0.6" cy="1.8" rx="3.8" ry="2.1" fill="#e3cbb0" />
            <ellipse cx="-2.6" cy="2.2" rx="2.2" ry="1.4" fill="#c9a583" />
          </g>
        </g>

        <g v-else-if="layer.type === 'basterma'">
          <g v-for="(p, i) in layer.items" :key="i" :transform="p.t">
            <path
              d="M-9 -2.6C-4 -5 4 -4.2 9 -2C10 0 9.4 2.6 8 3.2C3 4.6 -4 4.6 -9 2.6C-10 1 -10 -1 -9 -2.6Z"
              fill="#7d1f1f"
              stroke="#c96d1f"
              stroke-width="1.2"
            />
            <path d="M-6 -0.5C-2 -1.8 3 -1 6.5 0.4" fill="none" stroke="#a8403a" stroke-width="0.8" />
          </g>
        </g>

        <g v-else-if="layer.type === 'arugula'">
          <g v-for="(p, i) in layer.items" :key="i" :transform="p.t">
            <path
              d="M0 -9C3.2 -6.6 2 -3.4 3.8 -1.2C2 0 3.2 3.2 1.6 4.4C1 6.4 0.5 7.6 0 10C-0.5 7.6 -1 6.4 -1.6 4.4C-3.2 3.2 -2 0 -3.8 -1.2C-2 -3.4 -3.2 -6.6 0 -9Z"
              fill="#4f9130"
              stroke="#2f6418"
              stroke-width="0.4"
            />
            <path d="M0 -7.5L0 9" stroke="#2f6418" stroke-width="0.5" />
          </g>
        </g>

        <g v-else-if="layer.type === 'cheddar' || layer.type === 'roquefort'">
          <g v-for="(p, i) in layer.items" :key="i" :transform="p.t">
            <path :d="p.d" :fill="layer.type === 'cheddar' ? '#f4a534' : '#eef0dc'" opacity="0.95" />
            <template v-if="layer.type === 'roquefort'">
              <circle cx="-2.5" cy="-1.5" r="1.1" fill="#5f8f86" opacity="0.75" />
              <circle cx="2.2" cy="0.6" r="0.9" fill="#5f8f86" opacity="0.75" />
              <circle cx="-0.4" cy="2.8" r="0.8" fill="#5f8f86" opacity="0.75" />
            </template>
          </g>
        </g>

        <g v-else-if="layer.type === 'oil'">
          <circle v-for="(p, i) in layer.items" :key="i" :cx="p.x" :cy="p.y" :r="2.2 * p.s" fill="#f7cf4a" opacity="0.4" />
        </g>

        <g v-else-if="layer.type === 'zaatar'">
          <circle v-for="(p, i) in layer.items" :key="i" :cx="p.x" :cy="p.y" :r="0.7 * p.s" fill="#4f772d" />
        </g>
      </template>
    </g>

    <circle r="96" :fill="`url(#${uid}-shade)`" />
  </svg>
</template>
