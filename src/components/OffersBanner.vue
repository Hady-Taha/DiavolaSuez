<script setup>
// بانر العروض: كروت بتتسحب بالجنب، وكل عرض بيتضاف للطلب بضغطة.
// البيانات من offers في data/menu.js.
import { ref } from 'vue'
import { useCart } from '../composables/useCart'
import { offers } from '../data/menu'
import QtyStepper from './QtyStepper.vue'

const cart = useCart()

const TONES = {
  red: { card: 'bg-brand text-white', badge: 'bg-ink text-cream', action: 'bg-ink text-cream', dark: true },
  light: { card: 'border border-brand bg-card text-ink', badge: 'bg-brand text-white', action: 'bg-brand text-white', dark: false },
  dark: { card: 'bg-ink text-cream', badge: 'bg-brand text-white', action: 'bg-brand text-white', dark: false },
}

const track = ref(null)
const active = ref(0)

const centerGap = (card) => {
  const t = track.value.getBoundingClientRect()
  const c = card.getBoundingClientRect()
  return c.left + c.width / 2 - (t.left + t.width / 2)
}

// النقطة النشطة = أقرب كارت لنص البانر
function onScroll() {
  const gaps = [...track.value.children].map((card) => Math.abs(centerGap(card)))
  active.value = gaps.indexOf(Math.min(...gaps))
}

function go(i) {
  track.value.scrollBy({ left: centerGap(track.value.children[i]), behavior: 'smooth' })
}
</script>

<template>
  <section v-if="offers.length" aria-labelledby="offers-title" class="pt-4">
    <h2 id="offers-title" class="mb-2 px-4 font-display text-2xl">
      العروض <span class="text-brand">🔥</span>
    </h2>
    <div
      ref="track"
      class="offers flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4"
      @scroll.passive="onScroll"
    >
      <article
        v-for="o in offers"
        :key="o.id"
        class="relative flex shrink-0 snap-center flex-col overflow-hidden rounded-2xl p-4 shadow-sm"
        :class="[TONES[o.tone].card, offers.length > 1 ? 'w-[86%] md:w-[calc(50%-0.375rem)]' : 'w-full']"
      >
        <!-- شعلة اللوجو كخلفية خفيفة -->
        <svg
          viewBox="0 0 24 24"
          class="pointer-events-none absolute -top-3 end-1 h-24 w-24 opacity-15"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2c1 3.5-1.5 5-3 7.2C7.6 11.3 7 13 7 14.5a5 5 0 0 0 10 0c0-1.3-.5-2.6-1.3-3.7-.4 1.2-1.1 1.9-2 2.2.6-3.5-.2-7.800-1.700-11zM12 19.500a2.500 2.500 0 0 1-2.500-2.500c0-1.300.900-2.200 1.700-3.300.300 1 .900 1.600 1.800 1.900.900.400 1.500 1 1.500 1.900a2.500 2.500 0 0 1-2.500 2z" />
        </svg>

        <span
          v-if="o.badge"
          class="mb-1 self-start rounded-full px-3 py-0.5 text-xs font-bold"
          :class="TONES[o.tone].badge"
        >
          {{ o.badge }}
        </span>
        <h3 class="relative font-display text-2xl leading-tight md:text-3xl">{{ o.name }}</h3>
        <p class="relative text-sm font-semibold opacity-80">{{ o.desc }}</p>

        <div class="relative mt-auto flex items-center justify-between pt-3">
          <p class="flex items-baseline gap-2">
            <span class="font-display text-3xl leading-none">{{ o.price }} <span class="text-base">ج</span></span>
            <s v-if="o.oldPrice" class="text-sm font-semibold opacity-60">{{ o.oldPrice }} ج</s>
          </p>
          <QtyStepper
            v-if="cart.countOf(o.id)"
            :qty="cart.countOf(o.id)"
            :label="o.name"
            :dark="TONES[o.tone].dark"
            @inc="cart.add(o.id)"
            @dec="cart.removeOne(o.id)"
          />
          <button
            v-else
            type="button"
            class="h-11 rounded-full px-6 font-bold active:scale-95"
            :class="TONES[o.tone].action"
            :aria-label="`أضف ${o.name} للطلب`"
            @click="cart.add(o.id)"
          >
            أضف +
          </button>
        </div>
      </article>
    </div>

    <div v-if="offers.length > 1" class="mt-2 flex justify-center gap-1">
      <button
        v-for="(o, i) in offers"
        :key="o.id"
        type="button"
        class="grid h-6 place-items-center px-1"
        :aria-label="`العرض ${i + 1}`"
        :aria-current="i === active"
        @click="go(i)"
      >
        <span class="h-1.5 rounded-full transition-all" :class="i === active ? 'w-5 bg-brand' : 'w-1.5 bg-ink/25'"></span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.offers {
  scrollbar-width: none;
}
.offers::-webkit-scrollbar {
  display: none;
}
</style>
