<script setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { useCart } from '../composables/useCart'
import { delivery, extras } from '../data/menu'
import QtyStepper from './QtyStepper.vue'

const props = defineProps({ open: Boolean })
const emit = defineEmits(['close'])
const cart = useCart()
const { count, subtotal, total } = cart

// بيانات العميل بتتحفظ على جهازه عشان مايكتبهاش كل مرة
const CUSTOMER = 'diavola-customer-v1'
const saved = (() => {
  try {
    return JSON.parse(localStorage.getItem(CUSTOMER)) ?? {}
  } catch {
    return {}
  }
})()
const customer = reactive({ name: saved.name ?? '', address: saved.address ?? '', notes: '' })
watch(
  () => [customer.name, customer.address],
  ([name, address]) => {
    try {
      localStorage.setItem(CUSTOMER, JSON.stringify({ name, address }))
    } catch {
      // التخزين مش متاح — مش مشكلة
    }
  },
)

const expanded = ref(new Set())
const toggleExpanded = (uid) => {
  const next = new Set(expanded.value)
  next.has(uid) ? next.delete(uid) : next.add(uid)
  expanded.value = next
}

const tried = ref(false)
const sent = ref(false)
const errors = computed(() => ({
  name: customer.name.trim().length < 2 ? 'اكتب اسمك' : '',
  address: customer.address.trim().length < 5 ? 'اكتب عنوان التوصيل بالتفصيل' : '',
}))
const valid = computed(() => !errors.value.name && !errors.value.address)
const link = computed(() => cart.whatsappLink(customer))

const nameInput = ref(null)
const addressInput = ref(null)

function send(event) {
  tried.value = true
  if (!valid.value) {
    event.preventDefault()
    nextTick(() => (errors.value.name ? nameInput : addressInput).value?.focus())
    return
  }
  // اللينك بيفتح واتساب في تاب جديد، وهنا بنعرض رسالة التأكيد
  sent.value = true
}

function newOrder() {
  cart.clear()
  customer.notes = ''
  close()
}

function close() {
  emit('close')
}

watch(
  () => props.open,
  (open) => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (open) {
      sent.value = false
      tried.value = false
    }
  },
)
// لو السلة فضيت والشيت مفتوح، اقفله
watch(count, (n) => {
  if (!n && props.open && !sent.value) close()
})

const onKey = (e) => e.key === 'Escape' && props.open && close()
window.addEventListener('keydown', onKey)
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Transition name="fade">
    <div v-if="open" class="fixed inset-0 z-40 bg-black/70" @click="close"></div>
  </Transition>

  <Transition name="sheet">
    <section
      v-if="open"
      role="dialog"
      aria-modal="true"
      aria-label="طلبك"
      class="sheet fixed inset-0 z-50 flex flex-col bg-ink md:start-auto md:w-[460px] md:border-s md:border-white/10"
    >
      <header class="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <h2 class="font-display text-3xl">{{ sent ? 'خطوة أخيرة' : 'طلبك' }}</h2>
        <button
          type="button"
          class="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-2xl leading-none"
          aria-label="اقفل"
          @click="close"
        >
          ×
        </button>
      </header>

      <!-- بعد ما واتساب يتفتح -->
      <div v-if="sent" class="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
        <div class="grid h-20 w-20 place-items-center rounded-full bg-wa text-4xl text-ink">✓</div>
        <p class="font-display text-3xl leading-snug">دوس «إرسال» في واتساب<br />عشان طلبك يوصلنا</p>
        <p class="text-cream/70">الطلب مكتوب جاهز في المحادثة، ناقص بس تبعته.</p>
        <a
          :href="link"
          target="_blank"
          rel="noopener"
          class="w-full rounded-full bg-wa py-4 text-lg font-bold text-ink"
        >
          واتساب مافتحش؟ افتحه تاني
        </a>
        <button type="button" class="w-full rounded-full border border-white/20 py-4 font-bold" @click="newOrder">
          بعت الطلب — ابدأ طلب جديد
        </button>
        <button type="button" class="text-sm text-cream/60 underline" @click="sent = false">ارجع عدّل الطلب</button>
      </div>

      <template v-else>
        <div class="flex-1 space-y-6 overflow-y-auto overscroll-contain px-4 py-4">
          <!-- الأصناف -->
          <ul class="space-y-3">
            <li v-for="line in cart.lines" :key="line.uid" class="rounded-2xl border border-white/10 bg-coal p-3">
              <div class="flex items-center gap-3">
                <div class="min-w-0 flex-1">
                  <p class="font-display text-2xl leading-tight">{{ cart.items[line.id].name }}</p>
                  <p v-if="cart.isOffer(line.id)" class="text-sm text-cream/70">{{ cart.items[line.id].desc }}</p>
                  <p v-if="line.extras.length" class="text-sm text-cream/70">+ {{ line.extras.join('، ') }}</p>
                  <p class="font-bold text-brand">{{ cart.lineTotal(line) }} ج</p>
                </div>
                <QtyStepper
                  :qty="line.qty"
                  :label="cart.items[line.id].name"
                  @inc="cart.inc(line)"
                  @dec="cart.dec(line)"
                />
              </div>

              <template v-if="cart.isPizza(line.id)">
                <button
                  type="button"
                  class="mt-2 flex h-10 items-center gap-1 text-sm font-bold text-cream/80"
                  :aria-expanded="expanded.has(line.uid)"
                  @click="toggleExpanded(line.uid)"
                >
                  <span class="text-brand">{{ expanded.has(line.uid) ? '−' : '+' }}</span>
                  إضافات على البيتزا دي
                </button>
                <div v-if="expanded.has(line.uid)">
                  <div class="flex flex-wrap gap-2">
                    <button
                      v-for="e in extras"
                      :key="e.name"
                      type="button"
                      class="h-10 rounded-full border px-4 text-sm font-semibold"
                      :class="
                        line.extras.includes(e.name)
                          ? 'border-brand bg-brand text-ink'
                          : 'border-white/20 text-cream'
                      "
                      :aria-pressed="line.extras.includes(e.name)"
                      @click="cart.toggleExtra(line, e.name)"
                    >
                      {{ e.name }} +{{ e.price }}
                    </button>
                  </div>
                  <p v-if="line.qty > 1" class="mt-2 text-xs text-cream/60">
                    الإضافات هتتحط على الـ {{ line.qty }} بيتزا. عايز واحدة مختلفة؟ ضيفها تاني من المنيو.
                  </p>
                </div>
              </template>
            </li>
          </ul>

          <!-- بيانات التوصيل -->
          <div class="space-y-3">
            <h3 class="font-display text-2xl">هنوصّلك فين؟</h3>
            <label class="block">
              <span class="mb-1 block text-sm font-semibold">الاسم</span>
              <input
                ref="nameInput"
                v-model="customer.name"
                type="text"
                autocomplete="name"
                class="field"
                :class="tried && errors.name && 'field-error'"
                :aria-invalid="tried && !!errors.name"
              />
              <span v-if="tried && errors.name" class="mt-1 block text-sm text-brand">{{ errors.name }}</span>
            </label>
            <label class="block">
              <span class="mb-1 block text-sm font-semibold">العنوان بالتفصيل</span>
              <textarea
                ref="addressInput"
                v-model="customer.address"
                rows="2"
                autocomplete="street-address"
                placeholder="الشارع، رقم العمارة، الدور، علامة مميزة"
                class="field"
                :class="tried && errors.address && 'field-error'"
                :aria-invalid="tried && !!errors.address"
              ></textarea>
              <span v-if="tried && errors.address" class="mt-1 block text-sm text-brand">{{ errors.address }}</span>
            </label>
            <label class="block">
              <span class="mb-1 block text-sm font-semibold">ملاحظات <span class="text-cream/50">(اختياري)</span></span>
              <input v-model="customer.notes" type="text" class="field" />
            </label>
          </div>
        </div>

        <!-- الإجمالي وزرار الإرسال -->
        <footer class="sheet-footer space-y-3 border-t border-white/10 bg-coal px-4 pt-3">
          <dl class="space-y-1 text-sm">
            <div class="flex justify-between">
              <dt class="text-cream/70">الأصناف</dt>
              <dd>{{ subtotal }} ج</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-cream/70">التوصيل</dt>
              <dd>{{ delivery.fee == null ? 'هيتأكد على واتساب' : `${delivery.fee} ج` }}</dd>
            </div>
            <div class="flex items-baseline justify-between font-display text-2xl">
              <dt>الإجمالي</dt>
              <dd class="text-brand">{{ total }} ج</dd>
            </div>
          </dl>
          <a
            :href="link"
            target="_blank"
            rel="noopener"
            class="flex h-14 items-center justify-center gap-2 rounded-full bg-wa text-lg font-bold text-ink active:scale-[0.98]"
            @click="send"
          >
            <svg viewBox="0 0 24 24" class="h-6 w-6" fill="currentColor" aria-hidden="true">
              <path
                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
              />
            </svg>
            ابعت الطلب على واتساب
          </a>
        </footer>
      </template>
    </section>
  </Transition>
</template>

<style scoped>
.sheet-footer {
  padding-bottom: max(0.75rem, env(safe-area-inset-bottom));
}
.field {
  width: 100%;
  border-radius: 0.75rem;
  border: 1px solid rgb(255 255 255 / 0.2);
  background: var(--color-coal);
  padding: 0.75rem 1rem;
  font-size: 1rem; /* 16px عشان الآيفون مايعملش zoom */
  color: var(--color-cream);
}
.field:focus {
  outline: 2px solid var(--color-brand);
  outline-offset: 1px;
}
.field-error {
  border-color: var(--color-brand);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.sheet-enter-active,
.sheet-leave-active {
  transition: transform 0.25s ease-out;
}
.sheet-enter-from,
.sheet-leave-to {
  transform: translateY(100%);
}
@media (min-width: 768px) {
  .sheet-enter-from,
  .sheet-leave-to {
    transform: translateX(-100%);
  }
}
</style>
