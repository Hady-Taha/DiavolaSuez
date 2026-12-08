<script setup>
import { extras, pizzas } from '../data/menu'
import PizzaArt from './PizzaArt.vue'
</script>

<template>
  <section id="menu" class="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
    <header class="reveal mb-14 text-center">
      <h2 class="font-latin text-6xl text-white md:text-8xl" dir="ltr">MENU</h2>
      <p class="mt-3 inline-block -rotate-1 bg-brand px-6 py-1 font-display text-xl text-ink md:text-2xl" dir="ltr">
        Da Napoli a Suez
      </p>
    </header>

    <ul class="grid gap-x-14 md:grid-cols-2">
      <li
        v-for="p in pizzas"
        :key="p.id"
        class="menu-item group flex items-center gap-4 border-b border-white/10 py-5"
      >
        <div class="h-16 w-16 shrink-0 transition duration-700 ease-out group-hover:rotate-90 group-hover:scale-110 md:h-20 md:w-20">
          <PizzaArt :base="p.base" :toppings="p.toppings" :seed="p.seed" :image="p.image" />
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-baseline gap-3">
            <h3 class="font-display text-2xl md:text-3xl">{{ p.name }}</h3>
            <span class="flex-1 translate-y-[-4px] border-b border-dotted border-white/25"></span>
            <span class="font-display text-2xl text-brand md:text-3xl">
              {{ p.price }} <span class="text-base">ج</span>
            </span>
          </div>
          <p class="mt-1 text-sm leading-relaxed text-cream/60">{{ p.desc }}</p>
        </div>
      </li>
    </ul>

    <div class="reveal mt-16">
      <h3 class="mb-5 inline-block border-b-2 border-brand pb-1 font-display text-3xl">الإضافات</h3>
      <ul class="flex flex-wrap gap-3">
        <li
          v-for="e in extras"
          :key="e.name"
          class="flex items-baseline gap-3 rounded-full border border-white/15 bg-coal px-5 py-2"
        >
          <span class="font-semibold">{{ e.name }}</span>
          <span class="font-display text-lg text-brand">{{ e.price }} ج</span>
        </li>
      </ul>
    </div>
  </section>
</template>
