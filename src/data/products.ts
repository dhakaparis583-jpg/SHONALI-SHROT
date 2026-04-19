export interface FabricStory {
  origin: string
  technique: string
  details: string
}

export interface Product {
  id: number
  name: string
  nameBn: string
  image: string
  gallery: string[]
  description: string
  shortDescription: string
  price: number // BDT
  category: 'new' | 'men' | 'women' | 'heritage'
  fabricStory: FabricStory
  colors: string[]
  colorSwatches: string[]
  sizes: string[]
  material: string
  tag?: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: "The 'Boishakh' Contemporary Panjabi",
    nameBn: 'বৈশাখী পাঞ্জাবি',
    image: 'https://picsum.photos/seed/ss-panjabi/800/1050',
    gallery: [
      'https://picsum.photos/seed/ss-panjabi-2/800/1050',
      'https://picsum.photos/seed/ss-panjabi-3/800/1050',
    ],
    description:
      'A slim-fit Panjabi crafted from breathable 100% organic cotton, featuring subtle hand-embroidery on the collar inspired by Nakshi Kantha patterns. Designed for the modern man who carries his heritage with quiet confidence — equally at home at a rooftop gathering in Old Dhaka or a gallery opening in Gulshan.',
    shortDescription:
      'Slim-fit organic cotton Panjabi with Nakshi Kantha collar embroidery.',
    price: 3450,
    category: 'new',
    material: '100% Organic Cotton',
    fabricStory: {
      origin: 'Tangail, Dhaka Division',
      technique: 'Nakshi Kantha Hand Embroidery',
      details:
        'Woven by master weavers in Tangail — a district with over two centuries of handloom tradition. The collar embroidery draws from the Nakshi Kantha quilting art of rural Bangladesh, where women stitched stories into fabric using running stitch patterns. Each piece takes approximately 6 hours of hand-embroidery to complete.',
    },
    colors: ['Deep Indigo', 'Slate Grey', 'Ivory'],
    colorSwatches: ['#3B3F6B', '#6B7280', '#F5F0E8'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    tag: 'New Arrival',
  },
  {
    id: 2,
    name: "The 'Sondha' Jamdani Saree",
    nameBn: 'সন্ধ্যা জামদানি শাড়ি',
    image: 'https://picsum.photos/seed/ss-saree/800/1050',
    gallery: [
      'https://picsum.photos/seed/ss-saree-2/800/1050',
      'https://picsum.photos/seed/ss-saree-3/800/1050',
    ],
    description:
      "A UNESCO-protected heritage, the Jamdani saree is Bangladesh's most celebrated textile. The 'Sondha' (meaning dusk) collection captures the fleeting beauty of an evening over the Buriganga — deep indigo grounds with gold supplementary weft motifs inspired by the lotus and the padma pattern. Crafted by third-generation weavers in Rupganj, Narayanganj.",
    shortDescription:
      'Hand-woven Jamdani saree with traditional padma and lotus motifs.',
    price: 12500,
    category: 'heritage',
    material: '100% Cotton Muslin — Jamdani Weave',
    fabricStory: {
      origin: 'Rupganj, Narayanganj',
      technique: 'Jamdani Supplementary Weft (UNESCO Intangible Heritage)',
      details:
        "Jamdani is woven on a pit loom using a discontinuous supplementary weft technique — each motif is individually inserted by hand using small bobbin packages called 'nali'. A single 6-yard saree can take two weavers up to three weeks to complete. The name 'Jamdani' is believed to derive from the Persian words 'jam' (goblet) and 'dani' (container), a nod to its Mughal-era floral patterns.",
    },
    colors: ['Midnight & Gold', 'Ivory & Rose', 'Teal & Silver'],
    colorSwatches: ['#1C2E4A', '#F4EFE4', '#2A7B7B'],
    sizes: ['Free Size (6 yards)'],
    tag: 'Heritage',
  },
  {
    id: 3,
    name: "The 'Ekush' Linen Kurta",
    nameBn: 'একুশের লিনেন কুর্তা',
    image: 'https://picsum.photos/seed/ss-kurta/800/1050',
    gallery: [
      'https://picsum.photos/seed/ss-kurta-2/800/1050',
      'https://picsum.photos/seed/ss-kurta-3/800/1050',
    ],
    description:
      "Named for the 21st of February — Language Martyrs' Day — this kurta is a tribute to the cultural soul of Bangladesh. Cut from a breathable linen-cotton blend, it features a subtle Abjad-inspired print along the hem. The relaxed silhouette works effortlessly for day-to-evening wear across Dhaka's humid seasons.",
    shortDescription:
      "Language Martyrs' Day tribute — relaxed linen-cotton kurta with Abjad hem print.",
    price: 2850,
    category: 'men',
    material: 'Linen-Cotton Blend (60% Linen, 40% Cotton)',
    fabricStory: {
      origin: 'Manikganj, Dhaka Division',
      technique: 'Khadi Handloom Weaving',
      details:
        "Khadi — hand-spun, hand-woven cloth — was the fabric of resistance and identity across the Subcontinent. Manikganj's weavers have adapted traditional khadi techniques to incorporate Belgian linen fibres, creating a fabric that is both culturally rooted and suited to contemporary tailoring. The slight texture and natural breathability make it ideal for Bangladesh's tropical climate.",
    },
    colors: ['Mustard Yellow', 'Stone White', 'Brick Red'],
    colorSwatches: ['#C9972E', '#F5F0E8', '#9B4030'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    tag: 'Best Seller',
  },
  {
    id: 4,
    name: "The 'Nakshi' Embroidered Kurti",
    nameBn: 'নকশি কুর্তি',
    image: 'https://picsum.photos/seed/ss-kurti/800/1050',
    gallery: ['https://picsum.photos/seed/ss-kurti-2/800/1050'],
    description:
      'The Nakshi Kurti takes its soul from the Nakshi Kantha — the embroidered quilt of rural Bengal, where women would stitch the stories of their lives into cloth. Tailored in a relaxed A-line silhouette from pure muslin, each piece features hand-embroidered panels on the chest and sleeves using motifs sourced from archival Kantha pieces at the Bangladesh National Museum.',
    shortDescription:
      'Pure muslin A-line kurti with archival Nakshi Kantha chest and sleeve embroidery.',
    price: 3200,
    category: 'women',
    material: 'Pure Muslin Cotton',
    fabricStory: {
      origin: 'Mymensingh & Jamalpur, Northern Bangladesh',
      technique: 'Nakshi Kantha Running Stitch Embroidery',
      details:
        "Muslin from the northern regions of Bangladesh retains the closest character to the legendary 'Dhaka Muslin' (Woven Air) — the fabric so fine that Mughal emperors wore it as a status symbol. Contemporary muslin production in Mymensingh maintains the traditional 300+ thread count, providing the ideal base for intricate hand embroidery.",
    },
    colors: ['Sage Green', 'Dusty Rose', 'Natural Cream'],
    colorSwatches: ['#7A9E7E', '#C9A0A0', '#F5F0E8'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    tag: 'New Arrival',
  },
  {
    id: 5,
    name: "The 'Char' Block-Print Dress",
    nameBn: 'চর ব্লক-প্রিন্ট ড্রেস',
    image: 'https://picsum.photos/seed/ss-dress/800/1050',
    gallery: ['https://picsum.photos/seed/ss-dress-2/800/1050'],
    description:
      "Inspired by the ephemeral 'char' islands that rise and vanish in the mighty Jamuna River, this midi dress captures the raw beauty of Bengal's changing landscape. The hand block-printed geometric pattern references the rippling water and reed motifs used by char-dwelling communities. Cut from a fluid cotton voile, it moves with the wearer.",
    shortDescription:
      'Fluid cotton voile midi dress with hand block-printed water and reed motifs.',
    price: 4100,
    category: 'women',
    material: 'Cotton Voile',
    fabricStory: {
      origin: 'Rajshahi, Northwestern Bangladesh',
      technique: 'Hand Block Printing',
      details:
        "Rajshahi has been the centre of Bengal's block-printing tradition for centuries, originally developed alongside its thriving silk industry. Artisans carve intricate designs into teak wood blocks, which are then hand-dipped in natural indigo or iron-based dyes and stamped onto fabric. No two pieces are identical — slight variations in pressure and alignment are hallmarks of authentic handcraft.",
    },
    colors: ['Indigo & Natural', 'Terracotta & Cream', 'Forest & Sand'],
    colorSwatches: ['#1C2E4A', '#9B4030', '#2D4A30'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 6,
    name: "The 'Rajshahi' Silk Formal Panjabi",
    nameBn: 'রাজশাহী সিল্ক পাঞ্জাবি',
    image: 'https://picsum.photos/seed/ss-silk/800/1050',
    gallery: ['https://picsum.photos/seed/ss-silk-2/800/1050'],
    description:
      'The finest formal Panjabi in our Heritage Collection. Cut from pure Rajshahi Silk — the pride of Bangladesh — in a structured, straight-cut silhouette with mandarin collar and covered-button placket. Subtle self-woven striping in the fabric catches the light. A garment for weddings, Eid, and milestones.',
    shortDescription:
      'Heritage-grade pure Rajshahi Silk Panjabi for weddings and formal occasions.',
    price: 8900,
    category: 'heritage',
    material: 'Pure Rajshahi Mulberry Silk',
    fabricStory: {
      origin: 'Rajshahi & Chapai Nawabganj',
      technique: 'Rajshahi Silk Sericulture & Handloom',
      details:
        "Rajshahi Silk — locally known as 'Garad' — is produced from mulberry silkworm cocoons reared in the orchards of northwestern Bangladesh. The silk-producing region of Rajshahi and Chapai Nawabganj has maintained its sericulture tradition since the Mughal period. The silk is characterised by its natural lustre, smooth texture, and exceptional drape — properties that make it the gold standard for formal South Asian occasion wear.",
    },
    colors: ['Champagne Gold', 'Deep Burgundy', 'Midnight Navy'],
    colorSwatches: ['#C9A050', '#6B2030', '#1C2E4A'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    tag: 'Heritage',
  },
]

export default products
