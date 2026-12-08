<script setup>
defineProps({
  qty: { type: Number, required: true },
  label: { type: String, default: '' },
  // dark = للاستخدام فوق خلفية حمرا أو فاتحة
  dark: Boolean,
})
defineEmits(['inc', 'dec'])
</script>

<template>
  <div class="flex items-center rounded-full font-bold" :class="dark ? 'bg-ink text-cream' : 'bg-brand text-ink'">
    <button
      type="button"
      class="grid h-11 w-11 place-items-center rounded-full text-2xl leading-none active:bg-black/15"
      :aria-label="`شيل واحدة ${label}`"
      @click="$emit('dec')"
    >
      −
    </button>
    <span class="min-w-6 text-center font-display text-xl" aria-live="polite">{{ qty }}</span>
    <button
      type="button"
      class="grid h-11 w-11 place-items-center rounded-full text-2xl leading-none active:bg-black/15"
      :aria-label="`زوّد واحدة ${label}`"
      @click="$emit('inc')"
    >
      +
    </button>
  </div>
</template>
