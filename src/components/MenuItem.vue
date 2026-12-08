<script setup>
import { computed } from 'vue'
import { useCart } from '../composables/useCart'
import PizzaArt from './PizzaArt.vue'
import QtyStepper from './QtyStepper.vue'

const props = defineProps({ item: { type: Object, required: true } })
const cart = useCart()
const qty = computed(() => cart.countOf(props.item.id))
</script>

<template>
  <article
    class="flex gap-3 rounded-2xl border bg-card p-3 shadow-sm transition-colors"
    :class="qty ? 'border-brand' : 'border-ink/10'"
  >
    <div class="h-20 w-20 shrink-0">
      <PizzaArt v-if="item.base" :base="item.base" :toppings="item.toppings" :seed="item.seed" :image="item.image" />
      <!-- فرايز -->
      <svg v-else viewBox="0 0 80 80" class="h-full w-full" aria-hidden="true">
        <g fill="#f2c14e" stroke="#c9952b" stroke-width="1.5">
          <rect x="22" y="12" width="7" height="40" rx="2" transform="rotate(-8 25 32)" />
          <rect x="31" y="6" width="7" height="46" rx="2" />
          <rect x="40" y="10" width="7" height="42" rx="2" transform="rotate(5 43 31)" />
          <rect x="49" y="14" width="7" height="38" rx="2" transform="rotate(12 52 33)" />
        </g>
        <path d="M18 36h44l-5 36H23z" fill="#e2482e" />
        <path d="M18 36h44l-1.2 8H19.2z" fill="#b03929" />
      </svg>
    </div>

    <div class="flex min-w-0 flex-1 flex-col">
      <h3 class="font-display text-2xl leading-tight">{{ item.name }}</h3>
      <p class="text-sm leading-snug text-ink/60">{{ item.desc }}</p>
      <div class="mt-auto flex items-center justify-between pt-2">
        <p class="font-display text-2xl text-brand">{{ item.price }} <span class="text-base">ج</span></p>
        <QtyStepper v-if="qty" :qty="qty" :label="item.name" @inc="cart.add(item.id)" @dec="cart.removeOne(item.id)" />
        <button
          v-else
          type="button"
          class="h-11 rounded-full bg-brand px-6 font-bold text-white active:scale-95"
          :aria-label="`أضف ${item.name} للطلب`"
          @click="cart.add(item.id)"
        >
          أضف +
        </button>
      </div>
    </div>
  </article>
</template>
