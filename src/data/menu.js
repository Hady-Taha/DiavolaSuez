// كل بيانات المطعم في مكان واحد — عدّل هنا والموقع كله يتحدّث.

export const contact = {
  phone: '011 56577461',
  phoneIntl: '+201156577461',
  address:
    'السويس - شارع بورسعيد - أمام منتجع فيينا، في سور نادي أبناء السويس (تالت محل بعد باب النادي)',
  facebook: 'https://www.facebook.com/diavola.eg',
}

// base: tomato | cream | cheese  —  toppings بتحدد شكل رسمة البيتزا
// image: (اختياري) مسار صورة حقيقية PNG بخلفية شفافة تستبدل الرسمة
export const pizzas = [
  {
    id: 'margherita',
    name: 'مارجريتا',
    latin: 'MARGHERITA',
    price: 160,
    desc: 'صوص طماطم، جبنة موتزريلا، زيت زيتون',
    base: 'tomato',
    toppings: ['oil'],
    glow: 'rgb(74, 160, 62)',
  },
  {
    id: 'chicken-ranch',
    name: 'فراخ رانش',
    latin: 'CHICKEN RANCH',
    price: 220,
    desc: 'صوص طماطم، جبنة موتزريلا، زيت زيتون، فراخ، رانش',
    base: 'tomato',
    toppings: ['chicken', 'ranch'],
  },
  {
    id: 'diavola',
    name: 'ديافولا',
    latin: 'DIAVOLA',
    price: 225,
    desc: 'صوص طماطم، جبنة موتزريلا، ببروني، هالبينو، صوص ديافولا، زيت زيتون',
    base: 'tomato',
    toppings: ['pepperoni', 'jalapeno', 'diavolaSauce'],
    glow: 'rgb(226, 72, 46)',
  },
  {
    id: 'smoky',
    name: 'سموكي',
    latin: 'SMOKY',
    price: 205,
    desc: 'صوص طماطم، جبنة موتزريلا، تركي مدخن، صوص رانش، زيت زيتون',
    base: 'tomato',
    toppings: ['turkey', 'ranch'],
    glow: 'rgb(122, 134, 160)',
  },
  {
    id: 'chicken-mushroom',
    name: 'فراخ مشروم',
    latin: 'CHICKEN MUSHROOM',
    price: 260,
    desc: 'كريمة، فراخ، جبنة موتزريلا، مشروم فريش، زيت زعتر',
    base: 'cream',
    toppings: ['chicken', 'mushroom', 'zaatar'],
  },
  {
    id: 'pepperoni',
    name: 'ببروني',
    latin: 'PEPPERONI',
    price: 215,
    desc: 'صوص طماطم، جبنة موتزريلا، زيت زيتون، ببروني',
    base: 'tomato',
    toppings: ['pepperoni'],
  },
  {
    id: 'mix-cheese',
    name: 'ميكس جبن',
    latin: 'MIX CHEESE',
    price: 215,
    desc: 'ريكفورد، شيدر، موتزريلا، زيت زيتون',
    base: 'cheese',
    toppings: ['roquefort', 'cheddar'],
  },
  {
    id: 'salami',
    name: 'سلامي',
    latin: 'SALAMI',
    price: 200,
    desc: 'صوص طماطم، جبنة موتزريلا، سلامي، زيت زيتون',
    base: 'tomato',
    toppings: ['salami'],
  },
  {
    id: 'tuna',
    name: 'تونة',
    latin: 'TUNA',
    price: 215,
    desc: 'صوص طماطم، جبنة موتزريلا، تونة، زيت زيتون',
    base: 'tomato',
    toppings: ['tuna'],
  },
  {
    id: 'basterma',
    name: 'بسطرمة',
    latin: 'BASTERMA',
    price: 245,
    desc: 'صوص طماطم، جبنة موتزريلا، بسطرمة، صوص ديافولا، جرجير',
    base: 'tomato',
    toppings: ['basterma', 'diavolaSauce', 'arugula'],
    glow: 'rgb(222, 140, 40)',
  },
  {
    id: 'chicken',
    name: 'فراخ',
    latin: 'CHICKEN',
    price: 200,
    desc: 'صوص طماطم، جبنة موتزريلا، زيت زيتون، فراخ',
    base: 'tomato',
    toppings: ['chicken'],
  },
].map((p, i) => ({ ...p, seed: i + 1 }))

// النكهات اللي بتظهر في أول الصفحة (بالترتيب)
export const featured = ['diavola', 'margherita', 'basterma', 'smoky'].map((id) =>
  pizzas.find((p) => p.id === id),
)

export const extras = [
  { name: 'مشروم', price: 25 },
  { name: 'موتزريلا', price: 25 },
  { name: 'هالبينو', price: 15 },
  { name: 'فرايز', price: 30 },
  { name: 'ريكفورد', price: 20 },
  { name: 'شيدر', price: 20 },
  { name: 'صوص رانش', price: 20 },
  { name: 'صوص ديافولا', price: 20 },
]
