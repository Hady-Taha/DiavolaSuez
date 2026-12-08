<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import logo from './assets/logo.png'
import HeroShowcase from './components/HeroShowcase.vue'
import MenuSection from './components/MenuSection.vue'
import { contact } from './data/menu'
import { gsap, ScrollTrigger } from './plugins/gsap'

const root = ref(null)
const marquee = 'THE 18-HOUR FERMENTED DOUGH ✦ DA NAPOLI A SUEZ ✦ SINCE 2026 ✦ '
let ctx

onMounted(() => {
  ScrollTrigger.config({ ignoreMobileResize: true })
  document.fonts?.ready.then(() => ScrollTrigger.refresh())

  // الشريط العلوي ياخد خلفية بعد أول سكرول
  ScrollTrigger.create({
    start: 80,
    end: 'max',
    toggleClass: { targets: '.site-nav', className: 'is-solid' },
  })

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = gsap.context(() => {
    // الشريط الأحمر بيتحرك مع السكرول
    gsap.fromTo(
      '.marquee-track',
      { xPercent: -5 },
      {
        xPercent: -35,
        ease: 'none',
        scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )

    // اللوجو بيلف مع السكرول
    gsap.fromTo(
      '.story-logo',
      { rotation: -25 },
      {
        rotation: 25,
        ease: 'none',
        scrollTrigger: { trigger: '#story', start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )

    // عدّاد الـ 18 ساعة
    const hours = { v: 0 }
    gsap.to(hours, {
      v: 18,
      duration: 1.6,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.count-18', start: 'top 85%', once: true },
      onUpdate: () => (document.querySelector('.count-18').textContent = Math.round(hours.v)),
    })

    // العناصر بتظهر وهي طالعة لفوق
    gsap.set('.reveal, .menu-item', { y: 40, autoAlpha: 0 })
    ScrollTrigger.batch('.reveal, .menu-item', {
      start: 'top 90%',
      once: true,
      onEnter: (els) =>
        gsap.to(els, {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: 'power2.out',
          stagger: { amount: Math.min(0.4, els.length * 0.07) },
        }),
    })
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <div ref="root" class="clip-x">
    <!-- الشريط العلوي -->
    <nav class="site-nav fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-3 transition-colors duration-300 md:px-12">
      <a href="#top" aria-label="Diavola Suez">
        <img :src="logo" alt="Diavola Suez" class="h-14 w-14 md:h-16 md:w-16" />
      </a>
      <div class="flex items-center gap-7 font-semibold">
        <a href="#story" class="hidden transition hover:text-brand md:block">حكايتنا</a>
        <a href="#menu" class="hidden transition hover:text-brand md:block">المنيو</a>
        <a href="#contact" class="hidden transition hover:text-brand md:block">مكاننا</a>
        <a
          :href="`tel:${contact.phoneIntl}`"
          class="rounded-full bg-brand px-5 py-2 font-bold text-ink transition hover:bg-cream"
        >
          اطلب دلوقتي
        </a>
      </div>
    </nav>

    <main>
      <HeroShowcase />

      <!-- الغلاف بيقص أطراف الشريط المايل عشان الصفحة ماتتسحبش يمين وشمال -->
      <div class="clip-x pointer-events-none relative z-10 -my-8 py-8">
        <div class="marquee -mx-4 -rotate-2 overflow-hidden bg-brand py-3 text-ink md:py-4" dir="ltr">
          <div class="marquee-track w-max whitespace-nowrap font-latin text-2xl md:text-4xl">
            {{ marquee.repeat(8) }}
          </div>
        </div>
      </div>

      <!-- حكايتنا -->
      <section id="story" class="grain relative overflow-hidden">
        <div class="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-36">
          <div>
            <p class="reveal font-display text-xl text-brand">حكايتنا</p>
            <h2 class="reveal mt-2 font-display text-5xl leading-tight md:text-7xl">
              أول بيتزا إيطالي<br />في السويس
            </h2>
            <p class="reveal mt-6 max-w-md text-lg leading-loose text-cream/75">
              في ديافولا بنعمل البيتزا النابوليتانا زي ما بتتعمل في نابولي… بس بإيدين مصرية. عجينتنا
              بتتخمّر 18 ساعة كاملة عشان توصلك خفيفة وطرية وطعمها مايتنسيش.
            </p>

            <dl class="reveal mt-10 grid grid-cols-3 gap-4 text-center">
              <div class="rounded-2xl border border-white/10 bg-coal px-2 py-5">
                <dt class="count-18 font-display text-5xl text-brand md:text-6xl">18</dt>
                <dd class="mt-1 text-sm text-cream/70">ساعة تخمير</dd>
              </div>
              <div class="rounded-2xl border border-white/10 bg-coal px-2 py-5">
                <dt class="font-latin text-3xl leading-[3rem] text-brand md:text-4xl md:leading-[3.75rem]" dir="ltr">Napoli</dt>
                <dd class="mt-1 text-sm text-cream/70">الطريقة النابوليتانا</dd>
              </div>
              <div class="rounded-2xl border border-white/10 bg-coal px-2 py-5">
                <dt class="font-display text-5xl text-brand md:text-6xl">2026</dt>
                <dd class="mt-1 text-sm text-cream/70">سنة البداية</dd>
              </div>
            </dl>
          </div>

          <div class="reveal flex justify-center">
            <img :src="logo" alt="" class="story-logo w-64 md:w-96" />
          </div>
        </div>
      </section>

      <MenuSection />

      <!-- مكاننا -->
      <section id="contact" class="grain relative overflow-hidden bg-coal">
        <div class="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
          <h2 class="reveal font-display text-5xl md:text-7xl">جعان؟ <span class="text-brand">كلّمنا</span></h2>
          <a
            :href="`tel:${contact.phoneIntl}`"
            class="reveal mt-8 inline-block font-display text-5xl text-brand transition-colors hover:text-cream md:text-8xl"
            dir="ltr"
          >
            {{ contact.phone }}
          </a>
          <p class="reveal mx-auto mt-8 max-w-xl text-lg leading-loose text-cream/75">
            <svg class="mb-1 inline h-5 w-5 text-brand" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
            </svg>
            {{ contact.address }}
          </p>
          <div class="reveal mt-10 flex flex-wrap justify-center gap-4">
            <a
              :href="`tel:${contact.phoneIntl}`"
              class="rounded-full bg-brand px-8 py-3 font-bold text-ink transition hover:bg-cream"
            >
              اتصل دلوقتي
            </a>
            <a
              :href="contact.facebook"
              target="_blank"
              rel="noopener"
              class="rounded-full border border-cream/30 px-8 py-3 font-bold transition hover:border-brand hover:text-brand"
            >
              صفحتنا على فيسبوك
            </a>
          </div>
        </div>
      </section>
    </main>

    <footer class="flex flex-col items-center gap-3 px-6 py-10 text-center text-sm text-cream/50">
      <img :src="logo" alt="" class="h-20 w-20" />
      <p dir="ltr">© 2026 Diavola Suez — Da Napoli a Suez</p>
    </footer>
  </div>
</template>

<style scoped>
.site-nav {
  background: linear-gradient(rgb(14 14 14 / 0.85), transparent);
}
.site-nav.is-solid {
  background: rgb(14 14 14 / 0.88);
  backdrop-filter: blur(10px);
}
</style>
