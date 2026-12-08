// كل بيانات المطعم في مكان واحد — عدّل هنا والموقع كله يتحدّث.

export const contact = {
  phone: '011 56577461',
  phoneIntl: '+201156577461',
  // الرقم اللي الطلبات بتتبعتله على واتساب (كود الدولة من غير +)
  whatsapp: '201156577461',
  address:
    'السويس - شارع بورسعيد - أمام منتجع فيينا، في سور نادي أبناء السويس (تالت محل بعد باب النادي)',
  facebook: 'https://www.facebook.com/diavola.eg',
}

export const delivery = {
  // رسوم التوصيل الثابتة بالجنيه. null = "تتحدد على الواتساب".
  // لما أسعار المناطق تيجي من العميل هتتحط هنا.
  fee: null,
}

// base: tomato | cream | cheese  —  toppings بتحدد شكل رسمة البيتزا
// image: (اختياري) مسار صورة حقيقية PNG بخلفية شفافة تستبدل الرسمة
export const pizzas = [
  {
    id: 'margherita',
    name: 'مارجريتا',
    price: 160,
    desc: 'صوص طماطم، جبنة موتزريلا، زيت زيتون',
    base: 'tomato',
    toppings: ['oil'],
  },
  {
    id: 'chicken-ranch',
    name: 'فراخ رانش',
    price: 220,
    desc: 'صوص طماطم، جبنة موتزريلا، زيت زيتون، فراخ، رانش',
    base: 'tomato',
    toppings: ['chicken', 'ranch'],
  },
  {
    id: 'diavola',
    name: 'ديافولا',
    price: 225,
    desc: 'صوص طماطم، جبنة موتزريلا، ببروني، هالبينو، صوص ديافولا، زيت زيتون',
    base: 'tomato',
    toppings: ['pepperoni', 'jalapeno', 'diavolaSauce'],
  },
  {
    id: 'smoky',
    name: 'سموكي',
    price: 205,
    desc: 'صوص طماطم، جبنة موتزريلا، تركي مدخن، صوص رانش، زيت زيتون',
    base: 'tomato',
    toppings: ['turkey', 'ranch'],
  },
  {
    id: 'chicken-mushroom',
    name: 'فراخ مشروم',
    price: 260,
    desc: 'كريمة، فراخ، جبنة موتزريلا، مشروم فريش، زيت زعتر',
    base: 'cream',
    toppings: ['chicken', 'mushroom', 'zaatar'],
  },
  {
    id: 'pepperoni',
    name: 'ببروني',
    price: 215,
    desc: 'صوص طماطم، جبنة موتزريلا، زيت زيتون، ببروني',
    base: 'tomato',
    toppings: ['pepperoni'],
  },
  {
    id: 'mix-cheese',
    name: 'ميكس جبن',
    price: 215,
    desc: 'ريكفورد، شيدر، موتزريلا، زيت زيتون',
    base: 'cheese',
    toppings: ['roquefort', 'cheddar'],
  },
  {
    id: 'salami',
    name: 'سلامي',
    price: 200,
    desc: 'صوص طماطم، جبنة موتزريلا، سلامي، زيت زيتون',
    base: 'tomato',
    toppings: ['salami'],
  },
  {
    id: 'tuna',
    name: 'تونة',
    price: 215,
    desc: 'صوص طماطم، جبنة موتزريلا، تونة، زيت زيتون',
    base: 'tomato',
    toppings: ['tuna'],
  },
  {
    id: 'basterma',
    name: 'بسطرمة',
    price: 245,
    desc: 'صوص طماطم، جبنة موتزريلا، بسطرمة، صوص ديافولا، جرجير',
    base: 'tomato',
    toppings: ['basterma', 'diavolaSauce', 'arugula'],
  },
  {
    id: 'chicken',
    name: 'فراخ',
    price: 200,
    desc: 'صوص طماطم، جبنة موتزريلا، زيت زيتون، فراخ',
    base: 'tomato',
    toppings: ['chicken'],
  },
].map((p, i) => ({ ...p, seed: i + 1 }))

// إضافات بتتحط على البيتزا نفسها
export const extras = [
  { name: 'مشروم', price: 25 },
  { name: 'موتزريلا', price: 25 },
  { name: 'هالبينو', price: 15 },
  { name: 'ريكفورد', price: 20 },
  { name: 'شيدر', price: 20 },
  { name: 'صوص رانش', price: 20 },
  { name: 'صوص ديافولا', price: 20 },
]

// أصناف جانبية بتتطلب لوحدها
export const sides = [{ id: 'fries', name: 'فرايز', price: 30, desc: 'بطاطس مقلية' }]

// العروض اللي بتظهر في البانر فوق المنيو، والعميل يقدر يطلبها بضغطة. سيبها [] والبانر يختفي.
// ⚠ دي عروض تجريبية للعرض على صاحب المطعم — الأسعار والمحتوى لازم يتأكدوا منه قبل ما الموقع يتنشر للعملاء.
// desc = محتوى العرض (بيتكتب في رسالة الواتساب) · oldPrice = السعر قبل العرض (اختياري) · tone: red | dark | cream
export const offers = [
  {
    id: 'offer-diavola-combo',
    badge: 'كومبو',
    name: 'كومبو ديافولا',
    desc: 'بيتزا ديافولا + فرايز',
    price: 240,
    oldPrice: 255,
    tone: 'red',
  },
  {
    id: 'offer-two-margherita',
    badge: 'وفّر 30 ج',
    name: 'عرض الاتنين',
    desc: '2 بيتزا مارجريتا',
    price: 290,
    oldPrice: 320,
    tone: 'dark',
  },
  {
    id: 'offer-friends',
    badge: 'للصحاب',
    name: 'عزومة الصحاب',
    desc: 'ديافولا + ببروني + فراخ رانش + فرايز',
    price: 620,
    oldPrice: 690,
    tone: 'cream',
  },
]
