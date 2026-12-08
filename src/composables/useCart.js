// سلة الطلب: حالة واحدة مشتركة بين كل المكوّنات، ومحفوظة على جهاز العميل.
import { computed, reactive, watch } from 'vue'
import { contact, delivery, extras, offers, pizzas, sides } from '../data/menu'

const STORE = 'diavola-cart-v1'
const items = Object.fromEntries([...pizzas, ...sides, ...offers].map((i) => [i.id, i]))
const pizzaIds = new Set(pizzas.map((p) => p.id))
const offerIds = new Set(offers.map((o) => o.id))
const extraPrice = Object.fromEntries(extras.map((e) => [e.name, e.price]))

let uid = 0

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE))
    if (!Array.isArray(raw)) return []
    return raw
      .filter((l) => items[l.id] && l.qty >= 1 && Array.isArray(l.extras))
      .map((l) => ({
        uid: ++uid,
        id: l.id,
        qty: Math.min(99, Math.floor(l.qty)),
        extras: pizzaIds.has(l.id) ? l.extras.filter((e) => e in extraPrice) : [],
      }))
  } catch {
    return []
  }
}

const state = reactive({ lines: load() })

watch(
  () => state.lines,
  (lines) => {
    try {
      localStorage.setItem(STORE, JSON.stringify(lines.map(({ id, qty, extras }) => ({ id, qty, extras }))))
    } catch {
      // التخزين مش متاح (وضع خاص مثلاً) — السلة هتفضل شغالة لحد ما الصفحة تتقفل
    }
  },
  { deep: true },
)

const unitPrice = (line) => items[line.id].price + line.extras.reduce((sum, e) => sum + extraPrice[e], 0)
const lineTotal = (line) => unitPrice(line) * line.qty

const count = computed(() => state.lines.reduce((sum, l) => sum + l.qty, 0))
const subtotal = computed(() => state.lines.reduce((sum, l) => sum + lineTotal(l), 0))
const total = computed(() => subtotal.value + (delivery.fee ?? 0))

const countOf = (id) => state.lines.reduce((sum, l) => sum + (l.id === id ? l.qty : 0), 0)

// الإضافة من المنيو بتروح على السطر اللي من غير إضافات
function add(id) {
  const plain = state.lines.find((l) => l.id === id && !l.extras.length)
  if (plain) plain.qty = Math.min(99, plain.qty + 1)
  else state.lines.push({ uid: ++uid, id, qty: 1, extras: [] })
}

function dec(line) {
  if (line.qty > 1) line.qty--
  else state.lines.splice(state.lines.indexOf(line), 1)
}

// النقص من المنيو: من السطر اللي من غير إضافات الأول، وبعدين آخر سطر
function removeOne(id) {
  const mine = state.lines.filter((l) => l.id === id)
  const line = mine.find((l) => !l.extras.length) ?? mine.at(-1)
  if (line) dec(line)
}

function inc(line) {
  line.qty = Math.min(99, line.qty + 1)
}

function toggleExtra(line, name) {
  const i = line.extras.indexOf(name)
  if (i >= 0) line.extras.splice(i, 1)
  else line.extras.push(name)
}

function clear() {
  state.lines.splice(0)
}

// نص الطلب اللي بيتبعت على واتساب
function buildMessage({ name, address, notes }) {
  const rows = ['*طلب جديد من الموقع* 🍕', '']
  for (const line of state.lines) {
    rows.push(`${line.qty}× ${items[line.id].name} — ${lineTotal(line)} ج`)
    if (offerIds.has(line.id)) rows.push(`   (${items[line.id].desc})`)
    for (const e of line.extras) rows.push(`   + ${e} (${extraPrice[e]} ج)`)
  }
  rows.push('')
  if (delivery.fee == null) {
    rows.push(`*إجمالي الأصناف: ${subtotal.value} ج*`, 'التوصيل: يتحدد')
  } else {
    rows.push(`الأصناف: ${subtotal.value} ج`, `التوصيل: ${delivery.fee} ج`, `*الإجمالي: ${total.value} ج*`)
  }
  rows.push('', `الاسم: ${name.trim()}`, `العنوان: ${address.trim()}`)
  if (notes.trim()) rows.push(`ملاحظات: ${notes.trim()}`)
  return rows.join('\n')
}

const whatsappLink = (customer) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(buildMessage(customer))}`

export function useCart() {
  return {
    lines: state.lines,
    items,
    isPizza: (id) => pizzaIds.has(id),
    isOffer: (id) => offerIds.has(id),
    count,
    subtotal,
    total,
    countOf,
    unitPrice,
    lineTotal,
    add,
    inc,
    dec,
    removeOne,
    toggleExtra,
    clear,
    buildMessage,
    whatsappLink,
  }
}
