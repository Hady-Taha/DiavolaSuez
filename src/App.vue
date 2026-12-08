<script setup>
import { ref } from 'vue'
import logo from './assets/logo.png'
import MenuItem from './components/MenuItem.vue'
import OffersBanner from './components/OffersBanner.vue'
import OrderSheet from './components/OrderSheet.vue'
import { useCart } from './composables/useCart'
import { contact, pizzas, sides } from './data/menu'

const { count, subtotal } = useCart()
const sheetOpen = ref(false)
</script>

<template>
  <div class="mx-auto min-h-svh max-w-5xl" :class="count && 'pb-28'">
    <!-- هيدر صغير ثابت -->
    <header class="sticky top-0 z-30 border-b border-white/10 bg-ink/90 backdrop-blur">
      <div class="flex items-center gap-3 px-4 py-2">
        <img :src="logo" alt="" class="h-12 w-12" width="48" height="48" />
        <div class="min-w-0 flex-1">
          <p class="font-display text-2xl leading-none">ديافولا السويس</p>
          <p class="mt-1 text-xs text-cream/60">بيتزا نابوليتانا · توصيل لحد البيت</p>
        </div>
        <a
          :href="`tel:${contact.phoneIntl}`"
          class="grid h-11 w-11 place-items-center rounded-full bg-white/10"
          aria-label="اتصل بينا"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
          </svg>
        </a>
      </div>
    </header>

    <OffersBanner />

    <main class="px-4">
      <!-- إزاي تطلب: 3 خطوات -->
      <section class="pb-2 pt-6">
        <h1 class="font-display text-4xl leading-tight md:text-5xl">
          اطلب بيتزتك <span class="text-brand">في دقيقة</span>
        </h1>
        <ol class="mt-3 flex flex-wrap gap-2 text-sm font-semibold">
          <li
            v-for="(step, i) in ['اختار من المنيو', 'اكتب عنوانك', 'ابعت الطلب على واتساب']"
            :key="step"
            class="flex items-center gap-2 rounded-full bg-white/5 py-1 pe-3 ps-1"
          >
            <span class="grid h-6 w-6 place-items-center rounded-full bg-brand font-display text-ink">{{ i + 1 }}</span>
            {{ step }}
          </li>
        </ol>
      </section>

      <section aria-labelledby="pizzas-title" class="pt-6">
        <h2 id="pizzas-title" class="mb-3 font-display text-3xl">البيتزا</h2>
        <div class="grid gap-3 md:grid-cols-2">
          <MenuItem v-for="p in pizzas" :key="p.id" :item="p" />
        </div>
      </section>

      <section aria-labelledby="sides-title" class="pt-8">
        <h2 id="sides-title" class="mb-3 font-display text-3xl">جانبي</h2>
        <div class="grid gap-3 md:grid-cols-2">
          <MenuItem v-for="s in sides" :key="s.id" :item="s" />
        </div>
        <p class="mt-4 text-sm text-cream/60">
          عايز إضافات على البيتزا (مشروم، موتزريلا، صوصات…)؟ ضيف البيتزا الأول وهتلاقيها في «عرض الطلب».
        </p>
      </section>
    </main>

    <footer class="mt-12 border-t border-white/10 px-4 py-8 text-sm leading-relaxed text-cream/60">
      <p>{{ contact.address }}</p>
      <p class="mt-2 flex flex-wrap gap-x-5 gap-y-1">
        <a :href="`tel:${contact.phoneIntl}`" class="font-bold text-cream underline" dir="ltr">{{ contact.phone }}</a>
        <a :href="contact.facebook" target="_blank" rel="noopener" class="font-bold text-cream underline">فيسبوك</a>
      </p>
    </footer>

    <!-- شريط الطلب الثابت -->
    <Transition name="bar">
      <div v-if="count" class="order-bar fixed inset-x-0 bottom-0 z-30 px-3">
        <button
          type="button"
          class="mx-auto flex h-16 w-full max-w-xl items-center gap-3 rounded-2xl bg-brand px-4 text-ink shadow-2xl shadow-black active:scale-[0.99]"
          @click="sheetOpen = true"
        >
          <span :key="count" class="bump grid h-9 min-w-9 place-items-center rounded-full bg-ink px-2 font-display text-xl text-cream">
            {{ count }}
          </span>
          <span class="flex-1 text-start text-lg font-bold">عرض الطلب وإرساله</span>
          <span class="font-display text-2xl">{{ subtotal }} ج</span>
        </button>
      </div>
    </Transition>

    <OrderSheet :open="sheetOpen" @close="sheetOpen = false" />
  </div>
</template>

<style scoped>
.order-bar {
  padding-bottom: max(0.75rem, env(safe-area-inset-bottom));
}
.bar-enter-active,
.bar-leave-active {
  transition: transform 0.25s ease-out;
}
.bar-enter-from,
.bar-leave-to {
  transform: translateY(120%);
}
.bump {
  animation: bump 0.25s ease-out;
}
@keyframes bump {
  50% {
    scale: 1.3;
  }
}
</style>
