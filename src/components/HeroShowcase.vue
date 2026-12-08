<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from '../plugins/gsap'
import { contact, featured } from '../data/menu'
import PizzaArt from './PizzaArt.vue'

const root = ref(null)
const total = String(featured.length).padStart(2, '0')
let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    const hero = root.value
    const pizzas = gsap.utils.toArray('.hero-pizza')
    const names = gsap.utils.toArray('.hero-name')
    const infos = gsap.utils.toArray('.hero-info')
    const n = pizzas.length

    // أماكن البيتزا بالترتيب: مستخبية تحت ← باينة من تحت ← في النص ← طلعت فوق
    const spots = () => {
      const h = hero.offsetHeight
      return [
        { y: h, scale: 0.4, autoAlpha: 0 },
        { y: h * 0.56, scale: 0.5, autoAlpha: window.innerWidth >= 768 ? 1 : 0 },
        { y: 0, scale: 1, autoAlpha: 1 },
        { y: -h * 0.9, scale: 0.6, autoAlpha: 0 },
      ]
    }
    let S = spots()
    const ease = gsap.parseEase('power2.inOut')
    const glow = gsap.utils.interpolate(featured.map((f) => f.glow))
    const mix = (a, b, t) => a + (b - a) * t

    // النص بيظهر في النص التاني من الحركة ويختفي في النص الأول
    const fade = (els, p, prop, dist) =>
      els.forEach((el, i) => {
        const d = p - i
        const t = Math.max(0, 1 - Math.abs(d) * 2)
        gsap.set(el, { [prop]: -Math.sign(d) * dist * (1 - t), autoAlpha: t })
      })

    // p = رقم النكهة الحالية (كسور وهي بتتبدل)
    const render = (p) => {
      pizzas.forEach((el, i) => {
        const d = gsap.utils.clamp(0, 3, p - i + 2)
        const k = Math.min(Math.floor(d), 2)
        const t = ease(d - k)
        gsap.set(el, {
          y: mix(S[k].y, S[k + 1].y, t),
          scale: mix(S[k].scale, S[k + 1].scale, t),
          autoAlpha: mix(S[k].autoAlpha, S[k + 1].autoAlpha, t),
        })
      })
      fade(names, p, 'yPercent', 45)
      fade(infos, p, 'y', 20)
      gsap.set('.hero-spin', { rotation: p * 100 })
      gsap.set('.hero-floater', {
        yPercent: (i) => (i % 2 ? 60 : -60) * p,
        rotation: (i) => (i % 2 ? 50 : -50) * p,
      })
      hero.style.setProperty('--glow', glow(p / (n - 1)))
    }
    render(0)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // دخلة أول ما الصفحة تفتح
    gsap.from('.hero-stage', { scale: 0.6, rotation: -60, autoAlpha: 0, duration: 1.2, ease: 'power3.out' })
    gsap.from('.hero-names', { yPercent: 30, autoAlpha: 0, duration: 1, delay: 0.25, ease: 'power3.out' })
    gsap.from('.hero-infos', { y: 30, autoAlpha: 0, duration: 0.8, delay: 0.5, ease: 'power2.out' })

    // الـ Hero بيثبت والنكهات بتتبدل مع السكرول
    const state = { p: 0 }
    gsap.to(state, {
      p: n - 1,
      ease: 'none',
      onUpdate: () => render(state.p),
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: () => '+=' + hero.offsetHeight * (n - 1) * 0.9,
        pin: true,
        scrub: 0.6,
        snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.6 }, delay: 0.05, ease: 'power1.inOut' },
        onRefresh: () => {
          S = spots()
          render(state.p)
        },
      },
    })
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section
    id="top"
    ref="root"
    class="hero grain relative h-svh min-h-[560px] overflow-hidden"
    :style="{ '--glow': featured[0].glow }"
  >
    <div class="hero-bg absolute inset-0"></div>

    <!-- فلفل وريحان طايرين حوالين البيتزا -->
    <svg
      v-for="(fl, i) in [
        { c: 'left-[6%] top-[20%] w-14 md:w-24', leaf: true },
        { c: 'right-[7%] top-[16%] w-12 md:w-20', leaf: false },
        { c: 'left-[12%] bottom-[30%] w-10 md:w-20', leaf: false },
        { c: 'right-[10%] bottom-[34%] w-14 md:w-24', leaf: true },
      ]"
      :key="i"
      class="hero-floater absolute"
      :class="fl.c"
      viewBox="-20 -20 40 40"
      aria-hidden="true"
    >
      <g class="hero-bob" :style="{ animationDelay: `${-i * 1.3}s` }" :transform="`rotate(${i * 70 + 20})`">
        <template v-if="fl.leaf">
          <path d="M0 -17C11 -10 11 8 0 17C-11 8 -11 -10 0 -17Z" fill="#3f9434" />
          <path d="M0 -15L0 15M0 -6L5 -10M0 0L6 -4M0 6L5 2M0 -6L-5 -10M0 0L-6 -4M0 6L-5 2" stroke="#256b22" stroke-width="0.9" fill="none" />
        </template>
        <template v-else>
          <path d="M-3 -12C8 -10 11 4 1 18C0 8 -8 2 -7 -8C-6 -11 -5 -12 -3 -12Z" fill="#e2482e" />
          <path d="M-5 -9C-2 -6 1 0 1 8" stroke="#ff8a6b" stroke-width="1" fill="none" opacity="0.6" />
          <path d="M-7 -9C-5 -13 -2 -13 0 -11L-2 -17C-2 -18 -4 -18 -4 -17Z" fill="#3f9434" />
        </template>
      </g>
    </svg>

    <!-- البيتزا -->
    <div class="hero-stage absolute">
      <div v-for="p in featured" :key="p.id" class="hero-pizza absolute inset-0">
        <div class="absolute inset-[5%] translate-y-[9%] rounded-full bg-black/70 blur-2xl"></div>
        <div class="hero-spin relative h-full w-full">
          <div class="hero-idle h-full w-full">
            <PizzaArt :base="p.base" :toppings="p.toppings" :seed="p.seed" :image="p.image" detail />
          </div>
        </div>
      </div>
    </div>

    <!-- اسم النكهة بالحروف الكبيرة -->
    <div class="hero-names pointer-events-none absolute inset-x-0" dir="ltr">
      <div v-for="p in featured" :key="p.id" class="hero-name absolute inset-x-0 top-0 text-center">
        <span class="block -translate-y-1/2" :style="{ '--n': p.latin.length }">{{ p.latin }}</span>
      </div>
    </div>

    <!-- الاسم والسعر -->
    <div class="hero-infos absolute inset-x-0 bottom-0 grid px-6 pb-6 md:px-12 md:pb-10">
      <div
        v-for="(p, i) in featured"
        :key="p.id"
        class="hero-info col-start-1 row-start-1 flex flex-col items-center gap-2 text-center md:flex-row md:items-end md:justify-between md:text-start"
      >
        <div class="md:max-w-xs">
          <p class="font-latin text-sm tracking-widest text-brand" dir="ltr">
            {{ String(i + 1).padStart(2, '0') }} / {{ total }}
          </p>
          <h2 class="font-display text-4xl leading-tight md:text-6xl">{{ p.name }}</h2>
          <p class="mt-1 text-sm leading-relaxed text-cream/70">{{ p.desc }}</p>
        </div>
        <div class="flex flex-col items-center gap-3 md:items-end">
          <p class="font-display text-5xl leading-none text-brand md:text-7xl">
            {{ p.price }} <span class="text-2xl md:text-3xl">ج</span>
          </p>
          <a
            :href="`tel:${contact.phoneIntl}`"
            class="hidden rounded-full border border-cream/30 px-6 py-2 text-sm font-bold transition hover:border-brand hover:bg-brand hover:text-ink md:inline-block"
          >
            اطلبها دلوقتي
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  --s: min(46svh, 82vw);
  --cy: 40%;
}
@media (min-width: 768px) {
  .hero {
    --s: min(58svh, 56vw);
    --cy: 46%;
  }
}
.hero-bg {
  background:
    radial-gradient(circle at 50% var(--cy), color-mix(in srgb, var(--glow) 75%, transparent) 0%, transparent 62%),
    var(--color-ink);
}
.hero-stage {
  width: var(--s);
  height: var(--s);
  left: calc(50% - var(--s) / 2);
  top: calc(var(--cy) - var(--s) / 2);
}
.hero-pizza,
.hero-spin {
  will-change: transform;
}
.hero-idle {
  animation: spin-slow 90s linear infinite;
}
.hero-bob {
  animation: bob 5s ease-in-out infinite;
}
.hero-names {
  top: var(--cy);
  container-type: inline-size;
}
.hero-name span {
  font-family: var(--font-latin);
  font-size: min(calc(118cqw / var(--n)), 24svh);
  line-height: 1;
  white-space: nowrap;
  color: #fff;
  text-shadow: 0 6px 30px rgb(0 0 0 / 0.45);
}
</style>
