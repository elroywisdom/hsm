import type { Category, Post, Product, Settings, Slide } from '@/lib/types'

/**
 * Local content used until the Sanity project is connected
 * (NEXT_PUBLIC_SANITY_PROJECT_ID). Everything here comes from HSM's
 * signed website brief (4 Aug 2022). Run `npm run seed` in /studio to
 * push it into Sanity so the HSM team can edit it there.
 */

export const settings: Settings = {
  companyName: 'HSM International Limited',
  slogan: 'Enjoy the taste',
  founded: '1992',
  rcNumber: 'RC 199382',
  office: {
    label: 'Head office',
    address: 'House 10, B14 Street, Citec Estate, Mbora, Jabi Airport Road, Abuja',
    phones: ['09-292081'],
    email: 'hsmoffice@yahoo.com',
  },
  factory: {
    label: 'Factory',
    address: 'Plot 625, Cadastral Zone B02, Durumi District, Abuja',
    phones: ['0708 448 4139', '0708 861 0294'],
    email: 'hsm.international@yahoo.com',
  },
  // Purpose / Mission & Vision, from the signed brief.
  purpose: 'HSM International Limited is a biscuits, bread and confectionery company.',
  mission:
    'We are committed to being the best in what we do. To ensure quality, we run a state-of-the-art laboratory that checks every batch against our standards.',
  vision: 'To be the best in our field of manufacture.',
  directors: ['Hadiza Ali Wukari', 'Juliana Iwuala'],
  shareholders: ['Aisha Nana Ali Wukari'],
  managers: [
    {
      role: 'Production Manager',
      name: 'Waleed Badereddine Mohammed Amin',
      phone: '0901 999 1181',
      email: 'badereddinewaleed@gmail.com',
    },
    {
      role: 'Administration Manager',
      name: 'Kabiru Mohammed Abuja',
      phone: '0803 597 5479',
      email: 'mkabuja@gmail.com',
    },
  ],
  social: [],
}

export const categories: Category[] = [
  {
    slug: 'biscuits',
    title: 'Biscuits',
    description: 'Crisp, golden biscuits baked with barley malt extract.',
  },
  {
    slug: 'bread',
    title: 'Bread',
    description: 'Soft, fresh loaves baked daily in Abuja for homes and stores.',
  },
  {
    slug: 'confectionery',
    title: 'Confectionery',
    description: 'Rolls, buns and pastries for hotels, caterers and retailers.',
  },
]

const img = (src: string, alt: string, width = 1600, height = 1200, illustrative = false) => ({
  src,
  alt,
  width,
  height,
  illustrative,
})

export const products: Product[] = [
  {
    slug: 'malted-milk-biscuits',
    tone: { bg: '#0a2e1e', ink: '#efe7d6' },
    name: 'HSM Malted Milk Biscuits',
    category: 'biscuits',
    tagline: 'Baked with barley malt extract',
    description:
      'Our signature biscuit. A crisp, lightly sweet malted milk biscuit baked with barley malt extract and milk solids. Made for tea time, school bags and every shop shelf.',
    packSizes: ['55g', '110g', '165g', '220g'],
    nafdacNumber: 'A8-9084',
    ingredients: ['Wheat flour', 'Sugar', 'Salt', 'Milk solid', 'Malt extract', 'Vegetable fat', 'Water'],
    images: [
      img('/images/malted-milk-packs.jpg', 'Two packs of HSM Malted Milk Biscuits, 165g', 1100, 1115),
      img('/images/malted-milk-pack.jpg', 'HSM Malted Milk Biscuits 165g pack', 1100, 500),
    ],
    featured: true,
  },
  {
    slug: 'milk-and-sweet-bread',
    tone: { bg: '#fffcf5', ink: '#0a2e1e' },
    name: 'HSM Milk & Sweet Bread',
    category: 'bread',
    tagline: 'Soft, milky and family-sized',
    description:
      'A soft, rich loaf made with whole milk powder and margarine. Sliced and wrapped in our yellow and green pack, it is the everyday bread Abuja families reach for.',
    packSizes: ['400g', '600g', '800g'],
    nafdacNumber: 'FCT/155C/ABC',
    ingredients: [
      'Wheat flour',
      'Sugar',
      'Whole milk powder',
      'Margarine',
      'Salt',
      'Instant yeast',
      'Improver',
      'Preservatives',
      'Milk flour',
      'Water',
    ],
    images: [img('/images/milk-sweet-bread-batch.jpg', 'A fresh batch of wrapped HSM Milk & Sweet Bread loaves in the bakery', 1184, 1194)],
    featured: true,
  },
  {
    slug: 'multi-cereal-bread',
    tone: { bg: '#0a2e1e', ink: '#efe7d6' },
    name: 'HSM Multi Cereal Bread',
    category: 'bread',
    tagline: 'Hearty grains in every slice',
    description:
      'A wholesome loaf baked with multi cereal flour for more texture and more goodness. Great toasted for breakfast or packed for lunch.',
    packSizes: ['800g'],
    nafdacNumber: 'FCT/157C/ABC',
    ingredients: ['Wheat flour', 'Multi cereal flour', 'Yeast', 'Improver', 'Preservatives', 'Water'],
    images: [img('/images/multi-cereal-bread.jpg', 'Sliced multi cereal loaf on a wooden board', 1536, 1024, true)],
    featured: true,
  },
  {
    slug: 'choco-chips-bread',
    tone: { bg: '#fffcf5', ink: '#0a2e1e' },
    name: 'HSM Choco Chips Bread',
    category: 'bread',
    tagline: 'A sweet treat, sliced',
    description:
      'Soft, sweet bread studded with chocolate chips. A favourite with children and a quick treat with tea.',
    packSizes: ['400g'],
    nafdacNumber: 'FCT/158C/ABC',
    ingredients: ['Wheat flour', 'Sugar', 'Salt', 'Milk solid', 'Malt extract', 'Vegetable fat', 'Water'],
    images: [img('/images/choco-chips-bread.jpg', 'Sliced chocolate chip bread', 1536, 1024, true)],
    featured: true,
  },
  {
    slug: 'whole-wheat-bread',
    tone: { bg: '#0a2e1e', ink: '#efe7d6' },
    name: 'HSM Whole Wheat Bread',
    category: 'bread',
    tagline: 'Wholesome, high-fibre goodness',
    description:
      'Baked with whole wheat flour for a nutty flavour and more fibre. A healthier choice that still tastes like fresh HSM bread.',
    packSizes: ['600g'],
    nafdacNumber: 'FCT/156C/ABC',
    ingredients: ['Whole wheat flour', 'Wheat flour', 'Salt', 'Yeast', 'Improver', 'Preservatives', 'Water'],
    images: [img('/images/whole-wheat-bread.jpg', 'Sliced whole wheat loaf', 1536, 1024, true)],
    featured: true,
  },
  {
    slug: 'confectionery',
    tone: { bg: '#fffcf5', ink: '#0a2e1e' },
    name: 'HSM Confectionery',
    category: 'confectionery',
    tagline: 'From burger buns to baguettes',
    description:
      'A full confectionery range baked fresh to order for hotels, restaurants, caterers, supermarkets and events.',
    packSizes: ['Made to order'],
    varieties: ['Bread rolls', 'Burger buns', 'Croissant', 'Bagel', 'Doughnut', 'Brioche', 'Baguette'],
    ingredients: [],
    images: [img('/images/confectionery.jpg', 'Assorted fresh bread rolls, buns, croissants, bagels, doughnuts, brioche and baguettes', 1536, 1024, true)],
    featured: true,
  },
]

export const slides: Slide[] = [
  {
    eyebrow: 'HSM Malted Milk Biscuits',
    title: 'Baked with barley malt extract',
    text: 'Crisp, golden and lightly sweet. In 55g, 110g, 165g and 220g packs for every shelf and every budget.',
    cta: { label: 'See the biscuits', href: '/products/malted-milk-biscuits' },
    image: img('/images/hero-biscuits.jpg', 'Malted milk biscuits with a splash of milk', 1536, 1024, true),
    mobileImage: img('/images/hero-biscuits-mobile.jpg', 'Malted milk biscuits with a splash of milk', 576, 1024, true),
  },
  {
    eyebrow: 'Baked in Abuja since 1992',
    title: 'Enjoy the taste',
    text: 'Biscuits, bread and confectionery from HSM International, made fresh every day and checked in our own laboratory.',
    cta: { label: 'Explore our products', href: '/products' },
    image: img('/images/hero-bakery.jpg', 'Fresh golden loaves cooling on racks in the HSM bakery', 1536, 1024, true),
    mobileImage: img('/images/hero-bakery-mobile.jpg', 'Fresh golden loaves cooling on racks in the HSM bakery', 576, 1024, true),
  },
  {
    eyebrow: 'For distributors and wholesale buyers',
    title: 'Stock HSM in your store',
    text: 'Join our distributor network or order in bulk for your supermarket, hotel or business. We reply within two working days.',
    cta: { label: 'Become a distributor', href: '/distributors' },
    image: img('/images/distribution.jpg', 'Crates of fresh bread ready for delivery', 1536, 1024, true),
    mobileImage: img('/images/distribution-mobile.jpg', 'Crates of fresh bread ready for delivery', 576, 1024, true),
  },
]

export const posts: Post[] = []

export const brandImages = {
  lab: img('/images/lab.jpg', 'Quality control technician testing samples in the HSM laboratory', 1536, 1024, true),
}
