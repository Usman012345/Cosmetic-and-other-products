import { BRAND_TEMPLATE } from '../../../shared/brandTemplate.js';

export const productsData = [
  {
    slug: 'kinnu-neroli-elixir',
    category: 'marmelade_jams',
    categoryLabel: { en: 'Hydrosols & Elixirs', it: 'Idrolati ed Elisir' },
    name: { en: 'Kinnu Blossom Vitamin-C Elixir', it: 'Elisir alla Zagara di Kinnu' },
    shortLabel: { en: 'KINNU NEROLI', it: 'ZAGARA DI KINNU' },
    description: {
      en: 'Steam-distilled Punjab kinnu blossom water infused with cold-pressed sweet orange peel oil for bright, dewy skin hydration. Retail: PKR 2,450 (100 ml) / PKR 5,200 (250 ml).',
      it: 'Acqua distillata di fiori di kinnu del Punjab con olio di scorza d’arancia spremuto a freddo per un’idratazione luminosa. Prezzo: PKR 2.450 (100 ml) / PKR 5.200 (250 ml).',
    },
    ingredients: {
      en: 'Citrus reticulata (Kinnu) flower distillate* (82%), vegetable glycerin*, cold-pressed sweet orange oil*, vitamin E. *organic',
      it: 'Distillato di fiori di Citrus reticulata* (82%), glicerina vegetale*, olio essenziale d’arancia dolce*, vitamina E. *biologico',
    },
    usefulTips: {
      en: 'Mist onto damp skin morning and evening before facial oils, or chill for a soothing Lahore summer refresher. (PKR 2,450 · 100 ml)',
      it: 'Vaporizzare su pelle umida mattina e sera prima degli oli viso o conservare in fresco nei mesi estivi. (PKR 2.450 · 100 ml)',
    },
    availableWeights: ['100 ml', '250 ml'],
    pricePkr: 2450,
    variants: [
      { size: '100 ml', pricePkr: 2450 },
      { size: '250 ml', pricePkr: 5200 },
    ],
    shelfLife: { en: '24 months', it: '24 mesi' },
    jarBaseImage: 'https://images.prismic.io/agrumea-site/ahvgwQeQX7-eWdIy_arancia_result.webp?auto=format%2Ccompress&w=1080',
    jarLabelImage: 'https://images.prismic.io/agrumea-site/ahvg-QeQX7-eWdIz_arancia_result-1.webp?auto=format%2Ccompress&w=1080',
    cardImage: 'https://images.prismic.io/agrumea-site/aiHjEweQX7-eWwIw_Frame42_result.webp?auto=format%2Ccompress&rect=1%2C0%2C734%2C962&w=828',
    galleryImages: [
      'https://images.prismic.io/agrumea-site/air0fqlQnVZVEOYX_picnic5_result.webp?auto=format%2Ccompress&w=2400',
      'https://images.prismic.io/agrumea-site/ajEl5Y1P9HI4UkHB_marmellatemix_result.webp?auto=format%2Ccompress&w=2400',
      'https://images.prismic.io/agrumea-site/ajEkDo1P9HI4UkEk_Frame61_result.webp?auto=format%2Ccompress&w=2400',
    ],
    labelAccent: '#e94e1b',
    labelBg: '#fdf3eb',
    featuredInHomeMarquee: true,
    sortOrder: 1,
  },
  {
    slug: 'badam-kesar-cream',
    category: 'spreadable_creams',
    categoryLabel: { en: 'Botanical Creams', it: 'Creme Botaniche' },
    name: { en: 'Saffron & Sweet Almond Whipped Balm', it: 'Balsamo Montato Mandorla e Zafferano' },
    shortLabel: { en: 'ALMOND SAFFRON', it: 'MANDORLA ZAFFERANO' },
    description: {
      en: 'Velvety barrier-repair cream whipped from cold-pressed sweet almonds, kokum butter, and Kashmiri saffron infusion. Retail: PKR 3,200 (100 g) / PKR 7,800 (300 g).',
      it: 'Crema vellutata riparatrice montata con mandorle dolci spremute a freddo, burro di kokum e infuso di zafferano. Prezzo: PKR 3.200 (100 g).',
    },
    ingredients: {
      en: 'Prunus amygdalus dulcis (Sweet Almond) oil* (48%), kokum butter*, rose hydrosol*, saffron extract*, beeswax. *organic',
      it: 'Olio di mandorle dolci* (48%), burro di kokum*, idrolato di rosa*, estratto di zafferano*, cera d’api. *biologico',
    },
    usefulTips: {
      en: 'Warm a pea-sized scoop between palms and press onto dry cheeks, cuticles, or elbows before sleep. (PKR 3,200 · 100 g)',
      it: 'Scaldare una noce di prodotto tra le mani e applicare su viso e zone secche prima di dormire. (PKR 3.200 · 100 g)',
    },
    availableWeights: ['100 g', '300 g', '1 kg'],
    pricePkr: 3200,
    variants: [
      { size: '100 g', pricePkr: 3200 },
      { size: '300 g', pricePkr: 7800 },
      { size: '1 kg', pricePkr: 19500 },
    ],
    shelfLife: { en: '24 months', it: '24 mesi' },
    jarBaseImage: 'https://images.prismic.io/agrumea-site/ahvhfAeQX7-eWdI-_mandorla_result.webp?auto=format%2Ccompress&w=1080',
    jarLabelImage: 'https://images.prismic.io/agrumea-site/ahvheweQX7-eWdI9_mandorla_result-1.webp?auto=format%2Ccompress&w=1080',
    cardImage: 'https://images.prismic.io/agrumea-site/aj0vFVbRV8_Qf4MP_aiRHEgeQX7-eW8K6_prestorosso_result.avif?auto=format%2Ccompress&rect=1%2C0%2C734%2C962&w=828',
    galleryImages: [
      'https://images.prismic.io/agrumea-site/ajEl5Y1P9HI4UkHB_marmellatemix_result.webp?auto=format%2Ccompress&w=2400',
      'https://images.prismic.io/agrumea-site/air0fqlQnVZVEOYX_picnic5_result.webp?auto=format%2Ccompress&w=2400',
    ],
    labelAccent: '#f39200',
    labelBg: '#fdf3eb',
    featuredInHomeMarquee: true,
    sortOrder: 2,
  },
  {
    slug: 'gulab-arq-toner',
    category: 'marmelade_jams',
    categoryLabel: { en: 'Hydrosols & Elixirs', it: 'Idrolati ed Elisir' },
    name: { en: 'Lahori Desi Gulab Hydrosol', it: 'Idrolato di Rosa Desi di Lahore' },
    shortLabel: { en: 'DESI GULAB', it: 'ROSA DESI' },
    description: {
      en: 'First-press copper-alembic rosewater distilled at dawn from heritage Pattoki & Lahore Damask petals. Retail: PKR 1,850 (100 ml) / PKR 3,900 (250 ml).',
      it: 'Acqua di rosa distillata all’alba in alambicco di rame da petali raccolti a mano nei giardini di Lahore. Prezzo: PKR 1.850 (100 ml).',
    },
    ingredients: {
      en: 'Rosa damascena (Desi Gulab) petal distillate* (99.4%), radish root ferment preservative. *organic',
      it: 'Distillato di petali di Rosa damascena* (99,4%), fermento naturale di ravanello. *biologico',
    },
    usefulTips: {
      en: 'Use to activate dry ubtan clay masks, calm post-sun redness, or refresh makeup throughout the day. (PKR 1,850 · 100 ml)',
      it: 'Ideale per attivare maschere all’argilla, lenire la pelle dopo il sole o rinfrescare il viso. (PKR 1.850 · 100 ml)',
    },
    availableWeights: ['100 ml', '250 ml'],
    pricePkr: 1850,
    variants: [
      { size: '100 ml', pricePkr: 1850 },
      { size: '250 ml', pricePkr: 3900 },
    ],
    shelfLife: { en: '24 months', it: '24 mesi' },
    jarBaseImage: 'https://images.prismic.io/agrumea-site/ahvheAeQX7-eWdI6_fragole_result.webp?auto=format%2Ccompress&w=1080',
    jarLabelImage: 'https://images.prismic.io/agrumea-site/ahvhdweQX7-eWdI5_fragola_result.webp?auto=format%2Ccompress&w=1080',
    cardImage: 'https://images.prismic.io/agrumea-site/aiHltAeQX7-eWwJL_fragole_result.webp?auto=format%2Ccompress&rect=1%2C0%2C734%2C962&w=828',
    galleryImages: [
      'https://images.prismic.io/agrumea-site/ajEl5Y1P9HI4UkHB_marmellatemix_result.webp?auto=format%2Ccompress&w=2400',
      'https://images.prismic.io/agrumea-site/air0fqlQnVZVEOYX_picnic5_result.webp?auto=format%2Ccompress&w=2400',
    ],
    labelAccent: '#762530',
    labelBg: '#fdf3eb',
    featuredInHomeMarquee: true,
    sortOrder: 3,
  },
  {
    slug: 'besan-haldi-ubtan',
    category: 'savoury',
    categoryLabel: { en: 'Ubtan & Clay Masks', it: 'Ubtan e Maschere' },
    name: { en: 'Turmeric & Rose Ubtan Polish', it: 'Scrub Ubtan Curcuma e Rosa' },
    shortLabel: { en: 'HALDI UBTAN', it: 'UBTAN CURCUMA' },
    description: {
      en: 'Traditional Lahori bridal exfoliating paste milled with stone-ground chickpea flour, wild turmeric, sandalwood, and crushed rose petals. Retail: PKR 2,100 (190 g).',
      it: 'Esfoliante tradizionale di Lahore con farina di ceci macinata a pietra, curcuma selvatica, sandalo e petali di rosa. Prezzo: PKR 2.100 (190 g).',
    },
    ingredients: {
      en: 'Cicer arietinum flour*, Multani mitti clay, Curcuma longa (wild turmeric)*, Santalum album powder, Rosa damascena petals*. *organic',
      it: 'Farina di ceci*, argilla Multani mitti, curcuma selvatica*, polvere di sandalo, petali di rosa*. *biologico',
    },
    usefulTips: {
      en: 'Mix 1 tablespoon with Desi Gulab hydrosol or raw yogurt into a smooth paste; massage gently and rinse after 8 minutes. (PKR 2,100 · 190 g)',
      it: 'Mescolare un cucchiaio con idrolato di rosa o yogurt; massaggiare delicatamente e risciacquare dopo 8 minuti. (PKR 2.100 · 190 g)',
    },
    availableWeights: ['190 g', '500 g', '1 kg'],
    pricePkr: 2100,
    variants: [
      { size: '190 g', pricePkr: 2100 },
      { size: '500 g', pricePkr: 4800 },
      { size: '1 kg', pricePkr: 8900 },
    ],
    shelfLife: { en: '18 months', it: '18 mesi' },
    jarBaseImage: 'https://images.prismic.io/agrumea-site/ahvhTgeQX7-eWdI0_caponata_result.webp?auto=format%2Ccompress&w=1080',
    jarLabelImage: 'https://images.prismic.io/agrumea-site/ahvhdAeQX7-eWdI2_caponata_result-1.webp?auto=format%2Ccompress&w=1080',
    cardImage: 'https://images.prismic.io/agrumea-site/aiRGHgeQX7-eW8K0_sinfonia_result.webp?auto=format%2Ccompress&rect=1%2C0%2C734%2C962&w=828',
    galleryImages: [
      'https://images.prismic.io/agrumea-site/ajEkDo1P9HI4UkEk_Frame61_result.webp?auto=format%2Ccompress&w=2400',
      'https://images.prismic.io/agrumea-site/air0fqlQnVZVEOYX_picnic5_result.webp?auto=format%2Ccompress&w=2400',
    ],
    labelAccent: '#c76f24',
    labelBg: '#fdf3eb',
    featuredInHomeMarquee: true,
    sortOrder: 4,
  },
  {
    slug: 'pista-body-butter',
    category: 'spreadable_creams',
    categoryLabel: { en: 'Botanical Creams', it: 'Creme Botaniche' },
    name: { en: 'Pistachio & Shea Body Soufflé', it: 'Burro Corpo Pistacchio e Karité' },
    shortLabel: { en: 'PISTACHIO SHEA', it: 'PISTACCHIO KARITÉ' },
    description: {
      en: 'Rich emollient body soufflé combining cold-pressed green pistachio oil with raw shea butter for dry winter skin. Retail: PKR 3,450 (190 g).',
      it: 'Burro corpo nutriente con olio di pistacchio spremuto a freddo e burro di karité grezzo per pelli secche. Prezzo: PKR 3.450 (190 g).',
    },
    ingredients: {
      en: 'Butyrospermum parkii (Shea) butter*, Pistacia vera seed oil* (35%), sweet almond oil*, natural vitamin E. *organic',
      it: 'Burro di karité*, olio di pistacchio* (35%), olio di mandorle dolci*, vitamina E naturale. *biologico',
    },
    usefulTips: {
      en: 'Apply directly after a warm bath while skin is lightly damp to lock in moisture for 24 hours. (PKR 3,450 · 190 g)',
      it: 'Applicare subito dopo il bagno su pelle leggermente umida per trattenere l’idratazione. (PKR 3.450 · 190 g)',
    },
    availableWeights: ['190 g', '500 g', '1 kg'],
    pricePkr: 3450,
    variants: [
      { size: '190 g', pricePkr: 3450 },
      { size: '500 g', pricePkr: 7900 },
      { size: '1 kg', pricePkr: 14500 },
    ],
    shelfLife: { en: '24 months', it: '24 mesi' },
    jarBaseImage: 'https://images.prismic.io/agrumea-site/ahvhfweQX7-eWdJB_pesto_result.webp?auto=format%2Ccompress&w=1080',
    jarLabelImage: 'https://images.prismic.io/agrumea-site/ahvhhAeQX7-eWdJG_pistacchio_result.webp?auto=format%2Ccompress&w=1080',
    cardImage: 'https://images.prismic.io/agrumea-site/aj0umFbRV8_Qf4LH_aiRHEgeQX7-eW8K6_prestorosso_result.avif?auto=format%2Ccompress&rect=1%2C0%2C734%2C962&w=828',
    galleryImages: [
      'https://images.prismic.io/agrumea-site/ajEl5Y1P9HI4UkHB_marmellatemix_result.webp?auto=format%2Ccompress&w=2400',
      'https://images.prismic.io/agrumea-site/air0fqlQnVZVEOYX_picnic5_result.webp?auto=format%2Ccompress&w=2400',
    ],
    labelAccent: '#4b6b2b',
    labelBg: '#fdf3eb',
    featuredInHomeMarquee: true,
    sortOrder: 5,
  },
  {
    slug: 'neem-tulsi-clay',
    category: 'savoury',
    categoryLabel: { en: 'Ubtan & Clay Masks', it: 'Ubtan e Maschere' },
    name: { en: 'Neem & Tulsi Clarifying Clay', it: 'Argilla Purificante Neem e Tulsi' },
    shortLabel: { en: 'NEEM & TULSI', it: 'NEEM E TULSI' },
    description: {
      en: 'Purifying mineral mask blending sun-dried neem leaf, holy basil, and Fuller’s earth for humid monsoon skin clarity. Retail: PKR 1,950 (190 g).',
      it: 'Maschera minerale purificante con foglie di neem essiccate al sole, tulsi e argilla naturale. Prezzo: PKR 1.950 (190 g).',
    },
    ingredients: {
      en: 'Solum fullonum (Multani Mitti), Azadirachta indica (Neem) leaf*, Ocimum tenuiflorum (Tulsi)*, tea tree hydrosol*. *organic',
      it: 'Argilla Multani Mitti, foglie di Neem*, Tulsi*, idrolato di tea tree*. *biologico',
    },
    usefulTips: {
      en: 'Apply a thin layer to T-zone or full face twice weekly; rinse before clay cracks completely. (PKR 1,950 · 190 g)',
      it: 'Applicare uno strato sottile due volte a settimana e risciacquare prima che l’argilla si asciughi del tutto. (PKR 1.950 · 190 g)',
    },
    availableWeights: ['190 g', '500 g'],
    pricePkr: 1950,
    variants: [
      { size: '190 g', pricePkr: 1950 },
      { size: '500 g', pricePkr: 4400 },
    ],
    shelfLife: { en: '24 months', it: '24 mesi' },
    jarBaseImage: 'https://images.prismic.io/agrumea-site/ahvhgweQX7-eWdJF_Pesto-salato_result.webp?auto=format%2Ccompress&w=1080',
    jarLabelImage: 'https://images.prismic.io/agrumea-site/ahvhgAeQX7-eWdJC_pesto_result-1.webp?auto=format%2Ccompress&w=1080',
    cardImage: 'https://images.prismic.io/agrumea-site/aiRE7geQX7-eW8Ku_smaraldo_result.webp?auto=format%2Ccompress&rect=1%2C0%2C734%2C962&w=828',
    galleryImages: [
      'https://images.prismic.io/agrumea-site/air0fqlQnVZVEOYX_picnic5_result.webp?auto=format%2Ccompress&w=2400',
      'https://images.prismic.io/agrumea-site/ajEkDo1P9HI4UkEk_Frame61_result.webp?auto=format%2Ccompress&w=2400',
    ],
    labelAccent: '#5d7a36',
    labelBg: '#fdf3eb',
    featuredInHomeMarquee: true,
    sortOrder: 6,
  },
  {
    slug: 'falsay-hibiscus-tint',
    category: 'marmelade_jams',
    categoryLabel: { en: 'Hydrosols & Elixirs', it: 'Idrolati ed Elisir' },
    name: { en: 'Falsa Berry & Hibiscus Lip & Cheek Nectar', it: 'Nettare Labbra e Guance Falsa e Ibisco' },
    shortLabel: { en: 'FALSA NECTAR', it: 'NETTARE FALSA' },
    description: {
      en: 'Antioxidant botanical gel-serum infused with summer falsa berry extract, hibiscus flower acids, and jojoba esters. Retail: PKR 1,650 (50 ml).',
      it: 'Siero-gel botanico antiossidante con estratto di bacche di falsa estive, ibisco e jojoba. Prezzo: PKR 1.650 (50 ml).',
    },
    ingredients: {
      en: 'Grewia asiatica (Falsa) fruit extract*, Hibiscus sabdariffa calyx*, vegetable squalane, beet root pigment*. *organic',
      it: 'Estratto di bacche di Falsa*, ibisco*, squalano vegetale, pigmento di barbabietola*. *biologico',
    },
    usefulTips: {
      en: 'Dab two drops onto apples of cheeks or bare lips for a sheer ruby flush and antioxidant glow. (PKR 1,650 · 50 ml)',
      it: 'Picchiettare due gocce su guance o labbra per un velo di colore rubino naturale. (PKR 1.650 · 50 ml)',
    },
    availableWeights: ['50 ml', '100 ml'],
    pricePkr: 1650,
    variants: [
      { size: '50 ml', pricePkr: 1650 },
      { size: '100 ml', pricePkr: 2950 },
    ],
    shelfLife: { en: '18 months', it: '18 mesi' },
    jarBaseImage: 'https://images.prismic.io/agrumea-site/ahvhegeQX7-eWdI8_gelsi_result.webp?auto=format%2Ccompress&w=1080',
    jarLabelImage: 'https://images.prismic.io/agrumea-site/ahvheQeQX7-eWdI7_gelsi_result-1.webp?auto=format%2Ccompress&w=1080',
    cardImage: 'https://images.prismic.io/agrumea-site/aiHkXgeQX7-eWwI5_gelsineri_result.webp?auto=format%2Ccompress&rect=1%2C0%2C734%2C962&w=828',
    galleryImages: [
      'https://images.prismic.io/agrumea-site/ajEl5Y1P9HI4UkHB_marmellatemix_result.webp?auto=format%2Ccompress&w=2400',
      'https://images.prismic.io/agrumea-site/ajEkDo1P9HI4UkEk_Frame61_result.webp?auto=format%2Ccompress&w=2400',
    ],
    labelAccent: '#b83227',
    labelBg: '#fdf3eb',
    featuredInHomeMarquee: true,
    sortOrder: 7,
  },
  {
    slug: 'amla-bhringraj-oil',
    category: 'spreadable_creams',
    categoryLabel: { en: 'Botanical Creams', it: 'Creme Botaniche' },
    name: { en: 'Amla & Black Sesame Scalp Balm', it: 'Balsamo Cuoio Capelluto Amla e Sesamo' },
    shortLabel: { en: 'AMLA SESAME', it: 'AMLA E SESAMO' },
    description: {
      en: 'Slow-macerated heritage hair and scalp pomade crafted with wild Indian gooseberry, black sesame oil, and rosemary. Retail: PKR 2,600 (190 g).',
      it: 'Pomata tradizionale per capelli macerata lentamente con amla, olio di sesamo nero e rosmarino. Prezzo: PKR 2.600 (190 g).',
    },
    ingredients: {
      en: 'Sesamum indicum (Black Sesame) oil*, Phyllanthus emblica (Amla) fruit*, Eclipta prostrata, beeswax*, rosemary oil*. *organic',
      it: 'Olio di sesamo nero*, frutto di Amla*, erbe ayurvediche*, cera d’api*, olio di rosmarino*. *biologico',
    },
    usefulTips: {
      en: 'Massage into scalp for 10 minutes before washing; leave overnight once weekly for deep root nourishment. (PKR 2,600 · 190 g)',
      it: 'Massaggiare sul cuoio capelluto per 10 minuti prima dello shampoo o lasciare in posa tutta la notte. (PKR 2.600 · 190 g)',
    },
    availableWeights: ['100 g', '190 g', '500 g'],
    pricePkr: 2600,
    variants: [
      { size: '100 g', pricePkr: 1750 },
      { size: '190 g', pricePkr: 2600 },
      { size: '500 g', pricePkr: 5900 },
    ],
    shelfLife: { en: '24 months', it: '24 mesi' },
    jarBaseImage: 'https://images.prismic.io/agrumea-site/ahvhdQeQX7-eWdI3_cipolla_result.webp?auto=format%2Ccompress&w=1080',
    jarLabelImage: 'https://images.prismic.io/agrumea-site/ahvhdgeQX7-eWdI4_cipolla-in-agrodolce_result.webp?auto=format%2Ccompress&w=1080',
    cardImage: 'https://images.prismic.io/agrumea-site/aiRFeQeQX7-eW8Kx_cipollsa_result.webp?auto=format%2Ccompress&rect=1%2C0%2C734%2C962&w=828',
    galleryImages: [
      'https://images.prismic.io/agrumea-site/ajEkDo1P9HI4UkEk_Frame61_result.webp?auto=format%2Ccompress&w=2400',
      'https://images.prismic.io/agrumea-site/air0fqlQnVZVEOYX_picnic5_result.webp?auto=format%2Ccompress&w=2400',
    ],
    labelAccent: '#762530',
    labelBg: '#fdf3eb',
    featuredInHomeMarquee: true,
    sortOrder: 8,
  },
  {
    slug: 'khas-sandal-scrub',
    category: 'savoury',
    categoryLabel: { en: 'Ubtan & Clay Masks', it: 'Ubtan e Maschere' },
    name: { en: 'Vetiver & Khewra Salt Body Polish', it: 'Scrub Corpo Vetiver e Sale Rosa' },
    shortLabel: { en: 'KHAS & SALT', it: 'VETIVER E SALE' },
    description: {
      en: 'Cooling mineral body polish combining finely milled Himalayan Khewra pink salt with earthy khus (vetiver) root oil. Retail: PKR 2,350 (250 g).',
      it: 'Scrub corpo rinfrescante con sale rosa dell’Himalaya di Khewra e olio di radice di vetiver. Prezzo: PKR 2.350 (250 g).',
    },
    ingredients: {
      en: 'Himalayan pink salt (65%), cold-pressed sunflower oil*, Chrysopogon zizanioides (Khus) root oil*, sweet almond oil*. *organic',
      it: 'Sale rosa dell’Himalaya (65%), olio di girasole spremuto a freddo*, olio di vetiver*, olio di mandorle*. *biologico',
    },
    usefulTips: {
      en: 'Buff onto damp shoulders and arms in circular strokes during shower; rinse cleanly without extra soap. (PKR 2,350 · 250 g)',
      it: 'Massaggiare con movimenti circolari sotto la doccia e risciacquare senza usare altro sapone. (PKR 2.350 · 250 g)',
    },
    availableWeights: ['250 g', '500 g', '1 kg'],
    pricePkr: 2350,
    variants: [
      { size: '250 g', pricePkr: 2350 },
      { size: '500 g', pricePkr: 4300 },
      { size: '1 kg', pricePkr: 7900 },
    ],
    shelfLife: { en: '24 months', it: '24 mesi' },
    jarBaseImage: 'https://images.prismic.io/agrumea-site/ahvhfQeQX7-eWdI__pesto-rosso_result.webp?auto=format%2Ccompress&w=1080',
    jarLabelImage: 'https://images.prismic.io/agrumea-site/ahvhfgeQX7-eWdJA_pesto-rosso_result-1.webp?auto=format%2Ccompress&w=1080',
    cardImage: 'https://images.prismic.io/agrumea-site/aiRHEgeQX7-eW8K6_prestorosso_result.webp?auto=format%2Ccompress&rect=1%2C0%2C734%2C962&w=828',
    galleryImages: [
      'https://images.prismic.io/agrumea-site/ajEkDo1P9HI4UkEk_Frame61_result.webp?auto=format%2Ccompress&w=2400',
      'https://images.prismic.io/agrumea-site/ajEl5Y1P9HI4UkHB_marmellatemix_result.webp?auto=format%2Ccompress&w=2400',
    ],
    labelAccent: '#d4382c',
    labelBg: '#fdf3eb',
    featuredInHomeMarquee: true,
    sortOrder: 9,
  },
  {
    slug: 'nimbu-chameli-hand-balm',
    category: 'spreadable_creams',
    categoryLabel: { en: 'Botanical Creams', it: 'Creme Botaniche' },
    name: { en: 'Motia Jasmine & Lemon Hand Salve', it: 'Unguento Mani Gelsomino Motia e Limone' },
    shortLabel: { en: 'MOTIA JASMINE', it: 'GELSOMINO MOTIA' },
    description: {
      en: 'Fragrant night-blooming Motia jasmine salve enriched with cold-pressed lemon rind butter for hardworking hands. Retail: PKR 1,750 (100 g).',
      it: 'Unguento profumato al gelsomino Motia e burro di limone per proteggere e ammorbidire le mani. Prezzo: PKR 1.750 (100 g).',
    },
    ingredients: {
      en: 'Jasminum sambac (Motia) wax*, mango seed butter*, Citrus limon peel oil*, sweet almond oil*. *organic',
      it: 'Cera di gelsomino Motia*, burro di mango*, olio essenziale di limone*, olio di mandorle dolci*. *biologico',
    },
    usefulTips: {
      en: 'Keep bedside for evening massage into palms, knuckles, and nails. (PKR 1,750 · 100 g)',
      it: 'Tenere sul comodino per un massaggio serale su mani e unghie. (PKR 1.750 · 100 g)',
    },
    availableWeights: ['100 g', '250 g'],
    pricePkr: 1750,
    variants: [
      { size: '100 g', pricePkr: 1750 },
      { size: '250 g', pricePkr: 3850 },
    ],
    shelfLife: { en: '24 months', it: '24 mesi' },
    jarBaseImage: 'https://images.prismic.io/agrumea-site/ahvgwQeQX7-eWdIy_arancia_result.webp?auto=format%2Ccompress&w=1080',
    jarLabelImage: 'https://images.prismic.io/agrumea-site/ahvg-QeQX7-eWdIz_arancia_result-1.webp?auto=format%2Ccompress&w=1080',
    cardImage: 'https://images.prismic.io/agrumea-site/aiHmlweQX7-eWwJR_pera_result.webp?auto=format%2Ccompress&rect=1%2C0%2C734%2C962&w=828',
    galleryImages: [
      'https://images.prismic.io/agrumea-site/ajEl5Y1P9HI4UkHB_marmellatemix_result.webp?auto=format%2Ccompress&w=2400',
      'https://images.prismic.io/agrumea-site/air0fqlQnVZVEOYX_picnic5_result.webp?auto=format%2Ccompress&w=2400',
    ],
    labelAccent: '#f39200',
    labelBg: '#fdf3eb',
    featuredInHomeMarquee: false,
    sortOrder: 10,
  },
];

export const monoPackData = [
  { slug: 'mp-gulab-mist', name: { en: 'Desi Gulab Travel Mist', it: 'Acqua di Rosa da Viaggio' }, shelfLife: { en: '24 months', it: '24 mesi' }, weight: '30 ml', pricePkr: 450, sortOrder: 1 },
  { slug: 'mp-kinnu-cleanser', name: { en: 'Kinnu Blossom Gel Wash', it: 'Detergente ai Fiori di Kinnu' }, shelfLife: { en: '24 months', it: '24 mesi' }, weight: '30 ml', pricePkr: 480, sortOrder: 2 },
  { slug: 'mp-motia-lotion', name: { en: 'Motia Jasmine Body Milk', it: 'Latte Corpo Gelsomino Motia' }, shelfLife: { en: '24 months', it: '24 mesi' }, weight: '30 ml', pricePkr: 520, sortOrder: 3 },
  { slug: 'mp-khus-wash', name: { en: 'Vetiver & Mint Bath Gel', it: 'Bagnoschiuma Vetiver e Menta' }, shelfLife: { en: '24 months', it: '24 mesi' }, weight: '30 ml', pricePkr: 490, sortOrder: 4 },
  { slug: 'mp-amla-shampoo', name: { en: 'Amla & Reetha Hair Wash', it: 'Shampoo Amla e Reetha' }, shelfLife: { en: '24 months', it: '24 mesi' }, weight: '30 ml', pricePkr: 510, sortOrder: 5 },
  { slug: 'mp-badam-cond', name: { en: 'Sweet Almond Silk Conditioner', it: 'Balsamo Seta alla Mandorla' }, shelfLife: { en: '24 months', it: '24 mesi' }, weight: '30 ml', pricePkr: 530, sortOrder: 6 },
  { slug: 'mp-ubtan-sachet', name: { en: 'Bridal Haldi Ubtan Sachet', it: 'Bustina Ubtan alla Curcuma' }, shelfLife: { en: '18 months', it: '18 mesi' }, weight: '30 g', pricePkr: 390, sortOrder: 7 },
  { slug: 'mp-neem-clay', name: { en: 'Neem & Multani Clay Pod', it: 'Maschera Neem e Argilla' }, shelfLife: { en: '24 months', it: '24 mesi' }, weight: '30 g', pricePkr: 420, sortOrder: 8 },
  { slug: 'mp-khewra-soak', name: { en: 'Khewra Pink Salt Bath Vial', it: 'Sali da Bagno Rosa di Khewra' }, shelfLife: { en: '36 months', it: '36 mesi' }, weight: '30 g', pricePkr: 360, sortOrder: 9 },
  { slug: 'mp-kesar-salve', name: { en: 'Saffron & Almond Hand Mini', it: 'Mini Crema Mani Zafferano' }, shelfLife: { en: '24 months', it: '24 mesi' }, weight: '30 g', pricePkr: 550, sortOrder: 10 },
];

export const pagesData = [
  {
    pageKey: 'home',
    seo: {
      title: BRAND_TEMPLATE.seo.title,
      description: BRAND_TEMPLATE.seo.description,
    },
    hero: {
      title: { en: 'SCROLL TO DISCOVER', it: 'SCORRI PER SCOPRIRE' },
      subtitle: { en: 'Lahori Botanical Apothecary', it: 'Bottega Botanica di Lahore' },
      coverImage: '/assets/svg/back-slider-home.svg',
    },
    intro: { text: { en: '', it: '' }, subtext: { en: '', it: '' } },
    sections: {
      prompt: { en: 'SCROLL TO DISCOVER', it: 'SCORRI PER SCOPRIRE' },
      circleBadgeEn: '/assets/svg/circle-text-en.svg',
      circleBadgeIt: '/assets/svg/circle-text-it.svg',
    },
  },
  {
    pageKey: 'pantry',
    seo: {
      title: {
        en: 'Hydrosols, Botanical Creams & Ubtan | Bagh-e-Gul Apothecary',
        it: 'Idrolati, Creme Botaniche e Ubtan | Bagh-e-Gul Apothecary',
      },
      description: {
        en: 'Explore our Lahori botanical apothecary: copper-distilled hydrosols, saffron almond balms, stone-milled ubtan clays, and boutique hotel miniatures.',
        it: 'Scopri la nostra bottega botanica di Lahore: idrolati distillati in rame, balsami alla mandorla e zafferano, maschere ubtan e miniature per hotel.',
      },
    },
    hero: {
      title: { en: 'APOTHECARY', it: 'BOTANICA' },
      subtitle: {
        en: 'From Lahore’s orchards, one jar at a time.',
        it: 'Dai frutteti di Lahore, un vasetto alla volta.',
      },
      coverImage: 'https://images.prismic.io/agrumea-site/aiF5XQeQX7-eWvFc_foto_result.webp?auto=format%2Ccompress&rect=0%2C0%2C1920%2C1440&w=2400',
    },
    intro: {
      text: {
        en: 'From Lahore’s orchards, one jar at a time.',
        it: 'Dai frutteti di Lahore, un vasetto alla volta.',
      },
      subtext: {
        en: 'We distil dawn-picked Desi Gulab petals, press Punjab citrus rinds, and stone-mill heritage clays to craft clean small-batch skincare without synthetic fillers.',
        it: 'Distilliamo petali di Rosa Desi raccolti all’alba, spremiamo agrumi del Punjab e maciniamo argille tradizionali per creare cosmetici botanici puri in piccoli lotti.',
      },
    },
    sections: {
      outroImage: 'https://images.prismic.io/agrumea-site/aiUYyAeQX7-eW8UX_immaginefinale_result.webp?auto=format%2Ccompress&rect=0%2C0%2C1920%2C1080&w=2400',
      categories: [
        {
          id: 'marmellate',
          navLabel: { en: 'Elixirs', it: 'Elisir' },
          categoryKey: 'marmelade_jams',
          title: { en: 'Hydrosols & Elixirs', it: 'Idrolati ed Elisir' },
          description: {
            en: 'First-press floral waters and antioxidant fruit nectars distilled in traditional copper alembics. Crafted from Pattoki Damask rose petals, Punjab kinnu blossoms, and summer falsa berries for instant radiance.',
            it: 'Acque floreali di prima distillazione e nettari antiossidanti ottenuti in tradizionali alambicchi di rame da rose di Pattoki, zagara di kinnu e bacche di falsa.',
          },
          coverImage: 'https://images.prismic.io/agrumea-site/aiHvzQeQX7-eWwLN_picnic2_result.webp?auto=format%2Ccompress&w=2400',
          weights: ['50 ml', '100 ml', '250 ml'],
        },
        {
          id: 'creme',
          navLabel: { en: 'Balms', it: 'Balsami' },
          categoryKey: 'spreadable_creams',
          title: { en: 'Botanical Creams', it: 'Creme Botaniche' },
          description: {
            en: 'Slow-whipped barrier balms, body soufflés, and scalp pomades anchored in cold-pressed sweet almond, green pistachio, and black sesame oils. Silky nourishment tailored for Lahore’s dry winters and sun-warmed seasons.',
            it: 'Balsami nutrienti, burri corpo montati e pomate per capelli con oli spremuti a freddo di mandorla dolce, pistacchio e sesamo nero.',
          },
          weights: ['100 g', '190 g', '500 g'],
        },
        {
          id: 'salati',
          navLabel: { en: 'Scrubs', it: 'Maschere' },
          categoryKey: 'savoury',
          title: { en: 'Ubtan & Clay Masks', it: 'Ubtan e Maschere' },
          description: {
            en: 'Time-honoured Pakistani bathing rituals reimagined for modern skin: bridal haldi ubtan, sun-dried neem and Multani mitti clays, and cooling Khewra Himalayan pink salt polishes milled fresh each month.',
            it: 'Rituali tradizionali pakistani reinterpretati per la cura quotidiana: ubtan alla curcuma, argille purificanti al neem e scrub al sale rosa di Khewra.',
          },
          bgImage: 'https://images.prismic.io/agrumea-site/aiPUVweQX7-eW77T_fondo_salati_result.webp?auto=format%2Ccompress&w=2400',
          frontImage: 'https://images.prismic.io/agrumea-site/aiPUYAeQX7-eW77U_primopianosalati_result.webp?auto=format%2Ccompress&w=2400',
          weights: ['190 g', '500 g', '1 kg'],
        },
        {
          id: 'monoporzione',
          navLabel: { en: 'Amenities', it: 'Miniature' },
          categoryKey: 'mono_pack',
          title: { en: 'Hotel Miniatures', it: 'Miniature Ospitalità' },
          description: {
            en: 'Thoughtful hospitality begins with scent and ritual. Our 30 ml and 30 g single-stay glass vials and kraft pods bring the serene fragrance of Bedian Road orchards into boutique hotels, guest suites, and bridal hampers across Pakistan.',
            it: 'L’ospitalità d’eccellenza nasce dal profumo e dal rituale. Le nostre miniature da 30 ml e 30 g portano i profumi botanici di Lahore in boutique hotel e suite.',
          },
          coverImage: 'https://images.prismic.io/agrumea-site/aiSJmgeQX7-eW8Qx_monodose.webp?auto=format%2Ccompress&w=2400',
          weights: ['30 ml', '30 g'],
        },
      ],
    },
  },
  {
    pageKey: 'production',
    seo: {
      title: {
        en: 'Orchard Harvest & Raw Botanicals | Bagh-e-Gul Apothecary',
        it: 'Raccolto e Materie Botaniche | Bagh-e-Gul Apothecary',
      },
      description: {
        en: 'Seasonal Punjab citrus blossoms, dawn-picked Damask roses, and cold-pressed nut oils sourced directly from our Bedian Road orchards.',
        it: 'Fiori di agrumi del Punjab, rose damascene raccolte all’alba e oli di frutta secca spremuti a freddo dai nostri frutteti di Lahore.',
      },
    },
    hero: {
      title: { en: 'HARVEST', it: 'RACCOLTO' },
      subtitle: {
        en: 'From Bedian’s soil to cold-pressed glass',
        it: 'Dalla terra di Bedian al vetro spremuto a freddo',
      },
      coverImage: 'https://images.prismic.io/agrumea-site/aiwEEalQnVZVESdk_limoni_result.webp?auto=format%2Ccompress&rect=0%2C0%2C1920%2C1440&w=2400',
    },
    intro: {
      text: {
        en: 'From Bedian’s soil to cold-pressed glass',
        it: 'Dalla terra di Bedian al vetro spremuto a freddo',
      },
      subtext: {
        en: 'Along the canal-irrigated groves of Bedian Road and partner estates in Pattoki and northern valleys, we harvest botanicals at peak essential-oil density.',
        it: 'Lungo i frutteti irrigati di Bedian Road e le tenute partner di Pattoki raccogliamo le piante botaniche nel momento di massima concentrazione aromatica.',
      },
    },
    sections: {
      citrus: {
        title: { en: 'Orchard Citrus & Petals', it: 'Agrumi e Petali del Frutteto' },
        packagingNote: { en: 'Harvest Crates: 10Kg', it: 'Cassette Raccolto: 10Kg' },
        rows: [
          { variety: { en: 'Pattoki Desi Gulab (Damask Rose)', it: 'Rosa Desi di Pattoki' }, period: { en: 'February – May', it: 'Febbraio – Maggio' }, format: '10Kg' },
          { variety: { en: 'Sargodha & Lahore Kinnu Blossom', it: 'Zagara di Kinnu del Punjab' }, period: { en: 'March – April', it: 'Marzo – Aprile' }, format: '10Kg' },
          { variety: { en: 'Night-Blooming Motia Jasmine', it: 'Gelsomino Motia Notturno' }, period: { en: 'May – September', it: 'Maggio – Settembre' }, format: '5Kg' },
          { variety: { en: 'Punjab Falsa Berry Harvest', it: 'Raccolto di Bacche di Falsa' }, period: { en: 'May – June', it: 'Maggio – Giugno' }, format: '10Kg' },
          { variety: { en: 'Desi Kagzi Lemon Rind', it: 'Scorza di Limone Kagzi' }, period: { en: 'October – March', it: 'Ottobre – Marzo' }, format: '10Kg' },
        ],
        gallery: [
          'https://images.prismic.io/agrumea-site/aj06EVbRV8_Qf4Yp_Frame86_result.webp?auto=format%2Ccompress&w=2400',
          'https://images.prismic.io/agrumea-site/aj06EVbRV8_Qf4Yq_Frame87_result.webp?auto=format%2Ccompress&w=2400',
          'https://images.prismic.io/agrumea-site/GJcS5EfIPn_hXgmJ_piantaagrumi_result.webp?auto=format%2Ccompress&w=2400',
        ],
      },
      nuts: {
        title: { en: 'Cold-Pressed Seeds & Nuts', it: 'Semi e Frutta Secca Spremuti a Freddo' },
        badge: {
          en: 'NITROGEN-SEALED / YEAR-ROUND HARVEST',
          it: 'SIGILLATI IN AZOTO / TUTTO L’ANNO',
        },
        rows: [
          { variety: { en: 'Cold-Pressed Sweet Almond Oil', it: 'Olio di Mandorla Dolce' }, packaging: { en: 'Amber glass / bulk tin', it: 'Vetro ambrato / latta' }, format: '500 ml / 1 L' },
          { variety: { en: 'Green Pistachio Kernel Oil', it: 'Olio di Pistacchio Verde' }, packaging: { en: 'Nitrogen-flushed drum', it: 'Fusto in azoto' }, format: '500 ml / 1 L' },
          { variety: { en: 'Black Sesame & Amla Macerate', it: 'Macerato Sesamo Nero e Amla' }, packaging: { en: 'UV-protected glass', it: 'Vetro protetto UV' }, format: '500 ml / 1 L' },
          { variety: { en: 'Stone-Milled Multani Clay & Haldi', it: 'Argilla Multani e Curcuma' }, packaging: { en: 'Moisture-locked kraft sack', it: 'Sacco kraft ermetico' }, format: '1 kg / 5 kg' },
        ],
        gallery: [
          'https://images.prismic.io/agrumea-site/lleh6MQ6zt474MMc_mandorla_result.webp?auto=format%2Ccompress&w=2400',
          'https://images.prismic.io/agrumea-site/aj06ElbRV8_Qf4Yr_Frame88_result.webp?auto=format%2Ccompress&w=2400',
          'https://images.prismic.io/agrumea-site/liKtQXWakwhAh1BC_pistacchio_result.webp?auto=format%2Ccompress&w=2400',
          'https://images.prismic.io/agrumea-site/aj06E1bRV8_Qf4Ys_Frame90_result.webp?auto=format%2Ccompress&w=2400',
        ],
      },
    },
  },
  {
    pageKey: 'experience',
    seo: {
      title: {
        en: 'Orchard Rituals & Distillation Workshops | Bagh-e-Gul Apothecary',
        it: 'Rituali nel Frutteto e Laboratori | Bagh-e-Gul Apothecary',
      },
      description: {
        en: 'Guided dawn rose harvests, copper-still distillation sessions, and custom ubtan blending workshops at Bagh-e-Gul Apothecary in Lahore.',
        it: 'Raccolta delle rose all’alba, distillazione in alambicco di rame e laboratori di miscelazione ubtan a Bagh-e-Gul Apothecary a Lahore.',
      },
    },
    hero: {
      title: { en: 'RITUALS', it: 'RITUALI' },
      subtitle: {
        en: 'An experience of orchards and botanicals',
        it: 'Un’esperienza di frutteti e botanica',
      },
      coverImage: 'https://images.prismic.io/agrumea-site/aiq0MqlQnVZVENrK_experience_result.webp?auto=format%2Ccompress&rect=0%2C0%2C1920%2C1440&w=2400',
    },
    intro: {
      text: {
        en: 'An experience of orchards and botanicals',
        it: 'Un’esperienza di frutteti e botanica',
      },
      subtext: {
        en: 'Discover our orchard rituals',
        it: 'Scopri i nostri rituali botanici',
      },
    },
    sections: {
      heading: { en: 'Discover our orchard rituals', it: 'Scopri i nostri rituali botanici' },
      experiences: [
        {
          number: '01',
          title: { en: 'Dawn Petal Walk (Bedian Gardens)', it: 'Raccolta all’Alba (Giardini di Bedian)' },
          duration: { en: '1h 30m', it: '1h 30m' },
          experienceLabel: { en: 'The Ritual', it: 'Il Rituale' },
          description: {
            en: 'Walk our fragrant rose and kinnu rows at sunrise with our master distiller, harvesting fresh blossoms into woven baskets while learning organic orchard stewardship. Booking: PKR 4,500 per guest.',
            it: 'Passeggia all’alba tra i filari di rose e kinnu con il nostro mastro distillatore, raccogliendo petali freschi in cesti intrecciati. Prenotazione: PKR 4.500 a ospite.',
          },
          includedLabel: { en: "What's included", it: 'Cosa è incluso' },
          included: {
            en: [
              'Guided sunrise walk through Bedian Road botanical plots',
              'Personal harvest basket of fresh petals & citrus leaves',
              'Chilled Desi Gulab & mint botanical infusion',
            ],
            it: [
              'Passeggiata guidata all’alba tra le coltivazioni di Bedian Road',
              'Cestino personale di petali freschi e foglie di agrumi',
              'Infuso botanico freddo alla Rosa Desi e menta',
            ],
          },
          image: 'https://images.prismic.io/agrumea-site/aivBdalQnVZVERGJ_arance_result.webp?auto=format%2Ccompress&w=2400',
        },
        {
          number: '02',
          title: { en: 'Copper Alembic & Balm Lab', it: 'Laboratorio Alambicco e Balsami' },
          duration: { en: '2h 00m', it: '2h 00m' },
          experienceLabel: { en: 'The Ritual', it: 'Il Rituale' },
          description: {
            en: 'Step inside our glass-walled Lahore studio to witness live hydrosol distillation and hand-pour your own saffron & sweet almond barrier balm. Booking: PKR 6,500 per guest.',
            it: 'Entra nel nostro studio di Lahore per assistere alla distillazione in rame e colare a mano il tuo balsamo alla mandorla e zafferano. Prenotazione: PKR 6.500 a ospite.',
          },
          includedLabel: { en: "What's included", it: 'Cosa è incluso' },
          included: {
            en: [
              'Live copper-still hydrosol distillation demonstration',
              'Custom formulation of a 100 g botanical balm jar',
              'Complimentary 100 ml Desi Gulab Hydrosol to take home',
            ],
            it: [
              'Dimostrazione dal vivo di distillazione in alambicco di rame',
              'Formulazione personalizzata di un balsamo botanico da 100 g',
              'Idrolato di Rosa Desi da 100 ml in omaggio',
            ],
          },
          image: 'https://images.prismic.io/agrumea-site/aiu8IalQnVZVEQ9V_vasetto_result.webp?auto=format%2Ccompress&w=2400',
        },
        {
          number: '03',
          title: { en: 'The Bridal Ubtan Blending Table', it: 'Tavola di Miscelazione Ubtan' },
          duration: { en: '1h 30m', it: '1h 30m' },
          experienceLabel: { en: 'The Ritual', it: 'Il Rituale' },
          description: {
            en: 'An intimate sensory gathering under our orchard shade canopy where small groups mill wild turmeric, sandalwood, Multani clay, and crushed rose petals into bespoke skincare rituals. Booking: PKR 5,500 per guest.',
            it: 'Un incontro sensoriale sotto gli alberi del frutteto per miscelare curcuma selvatica, sandalo, argilla Multani e petali di rosa in un rituale su misura. Prenotazione: PKR 5.500 a ospite.',
          },
          includedLabel: { en: "What's included", it: 'Cosa è incluso' },
          included: {
            en: [
              'Skin-type botanical consultation & scent profiling',
              'Two bespoke 190 g jars of freshly milled ubtan & clay',
              'Artisanal cardamom kahwa & roasted pistachio pairing',
            ],
            it: [
              'Consulenza botanica personalizzata per il tipo di pelle',
              'Due vasetti da 190 g di ubtan e argilla macinati al momento',
              'Kahwa al cardamomo e pistacchi tostati',
            ],
          },
          image: 'https://images.prismic.io/agrumea-site/air0fqlQnVZVEOYX_picnic5_result.webp?auto=format%2Ccompress&w=2400',
        },
      ],
    },
  },
  {
    pageKey: 'about',
    seo: {
      title: {
        en: 'Our Heritage | Bagh-e-Gul Apothecary',
        it: 'La Nostra Storia | Bagh-e-Gul Apothecary',
      },
      description: {
        en: 'A botanical craft tended since 1984: the Lahori orchard roots, slow distillation philosophy, and clean skincare vision of Bagh-e-Gul Apothecary.',
        it: 'Un’eredità botanica dal 1984: le radici nei frutteti di Lahore, la distillazione lenta e la visione cosmetica di Bagh-e-Gul Apothecary.',
      },
    },
    hero: {
      title: { en: 'HERITAGE', it: 'STORIA' },
      subtitle: {
        en: 'A botanical craft tended since 1984',
        it: 'Un’eredità botanica dal 1984',
      },
      coverImage: 'https://images.prismic.io/agrumea-site/aivGNKlQnVZVERR7_chisiamo_result.webp?auto=format%2Ccompress&rect=0%2C0%2C1920%2C1440&w=2400',
    },
    intro: {
      text: {
        en: 'A botanical craft tended since 1984',
        it: 'Un’eredità botanica dal 1984',
      },
      subtext: {
        en: 'For four decades, our family orchard on Lahore’s outskirts has cultivated fragrant roses, Punjab citrus, and medicinal herbs using patient, chemical-free farming.',
        it: 'Da quattro decenni il nostro frutteto alle porte di Lahore coltiva rose profumate, agrumi del Punjab ed erbe officinali con agricoltura rispettosa e senza chimica di sintesi.',
      },
    },
    sections: {
      story: {
        title: { en: 'Bagh-e-Gul Apothecary Jars', it: 'I Vasetti di Bagh-e-Gul' },
        paragraphs: {
          en: [
            'Founded in 1984 along the quiet canal banks of Bedian Road, Lahore, Bagh-e-Gul began as a family rose garden supplying copper-distilled arq-e-gulab and winter almond balms to neighbours and apothecaries.',
            'Passed across generations, every petal, citrus blossom, and botanical seed is still hand-harvested, cold-pressed, and bottled in small batches so active plant nutrients remain intact.',
          ],
          it: [
            'Fondata nel 1984 lungo i canali di Bedian Road a Lahore, Bagh-e-Gul nasce come giardino di rose di famiglia dedicato alla distillazione in rame di acqua di rose e balsami invernali alle mandorle.',
            'Tramandata di generazione in generazione, ogni raccolta di petali, fiori di agrumi e semi avviene ancora a mano, con spremitura a freddo e lavorazione in piccoli lotti.',
          ],
        },
        image: 'https://images.prismic.io/agrumea-site/aivfU6lQnVZVESDc_barattolisalati2_result.webp?auto=format%2Ccompress&w=2400',
      },
      vision: {
        title: { en: 'Vision', it: 'Visione' },
        paragraphs: {
          en: [
            'Our vision is rooted in transparency: honour South Asian botanical wisdom while meeting modern dermatological standards—zero parabens, zero synthetic fragrance, and traceable local harvests.',
            'Each glass vessel captures a single Lahore season, from cool February rose mornings to monsoon neem and Himalayan pink salt.',
          ],
          it: [
            'La nostra visione si basa sulla trasparenza: onorare la tradizione botanica sud-asiatica nel rispetto degli standard dermatologici moderni, senza parabeni né profumi sintetici.',
            'Ogni vasetto in vetro racchiude una stagione precisa di Lahore, dalle rose di febbraio al neem dei monsoni fino al sale rosa dell’Himalaya.',
          ],
        },
        bgImage: 'https://images.prismic.io/agrumea-site/aivXv6lQnVZVER1t_fondo_result.webp?auto=format%2Ccompress&w=2400',
        image: 'https://images.prismic.io/agrumea-site/aivdLKlQnVZVER_r_sebastiano_result.webp?auto=format%2Ccompress&w=2400',
      },
    },
  },
  {
    pageKey: 'contacts',
    seo: {
      title: {
        en: 'Contacts | Bagh-e-Gul Apothecary',
        it: 'Contatti | Bagh-e-Gul Apothecary',
      },
      description: {
        en: 'Get in touch with Bagh-e-Gul Apothecary in Gulberg III and Bedian Road, Lahore, Pakistan.',
        it: 'Contatta Bagh-e-Gul Apothecary a Gulberg III e Bedian Road, Lahore, Pakistan.',
      },
    },
    hero: {
      title: { en: 'Contact', it: 'Contatti' },
      subtitle: {
        en: 'Bagh-e-Gul grows from Lahore’s soil and thrives through craft.',
        it: 'Bagh-e-Gul nasce dalla terra di Lahore e cresce attraverso l’artigianato.',
      },
      coverImage: '',
    },
    intro: {
      text: {
        en: 'Bagh-e-Gul grows from Lahore’s soil and thrives through craft.',
        it: 'Bagh-e-Gul nasce dalla terra di Lahore e cresce attraverso l’artigianato.',
      },
      subtext: {
        en: 'For salon refills, boutique hotel amenities, bridal gifting hampers, or orchard ritual bookings, write to our Lahore studio directly.',
        it: 'Per forniture spa, miniature per boutique hotel, cofanetti regalo o prenotazioni dei rituali in frutteto, scrivi direttamente al nostro studio di Lahore.',
      },
    },
    sections: {
      followLabel: { en: 'Follow us', it: 'Seguici' },
      inquiryLabel: { en: 'Direct inquiries', it: 'Richieste dirette' },
    },
  },
  {
    pageKey: 'privacy',
    seo: {
      title: {
        en: 'Privacy & Cookie Policy | Bagh-e-Gul Apothecary',
        it: 'Privacy & Cookie Policy | Bagh-e-Gul Apothecary',
      },
      description: {
        en: 'Privacy, electronic data protection, and cookie notice for Bagh-e-Gul Botanicals (Pvt.) Ltd., Lahore, Pakistan.',
        it: 'Informativa sulla privacy, protezione dei dati elettronici e cookie di Bagh-e-Gul Botanicals (Pvt.) Ltd., Lahore, Pakistan.',
      },
    },
    hero: {
      title: { en: 'Privacy & Cookie Policy', it: 'Privacy & Cookie Policy' },
      subtitle: { en: 'Last updated 15 August 2026', it: 'Ultimo aggiornamento 15 Agosto 2026' },
      coverImage: '',
    },
    intro: { text: { en: '', it: '' }, subtext: { en: '', it: '' } },
    sections: {
      lastUpdated: { en: 'Last updated 15 August 2026', it: 'Ultimo aggiornamento 15 Agosto 2026' },
      clauses: [
        {
          number: '01',
          title: { en: 'Data Controller', it: 'Titolare del Trattamento' },
          body: {
            en: `The Data Controller is ${BRAND_TEMPLATE.legalEntity} (${BRAND_TEMPLATE.brandName}), Registered Office: ${BRAND_TEMPLATE.offices.registered.address}, ${BRAND_TEMPLATE.taxId}, email: ${BRAND_TEMPLATE.email}.`,
            it: `Il Titolare del Trattamento è ${BRAND_TEMPLATE.legalEntity} (${BRAND_TEMPLATE.brandName}), Sede Legale: ${BRAND_TEMPLATE.offices.registered.address}, ${BRAND_TEMPLATE.taxId}, email: ${BRAND_TEMPLATE.email}.`,
          },
        },
        {
          number: '02',
          title: { en: 'Information We Collect', it: 'Tipologie di Dati Raccolti' },
          body: {
            en: 'We process strictly necessary technical navigation data, language preference state, and contact details voluntarily shared via email or wholesale inquiry correspondence.',
            it: 'Trattiamo dati tecnici di navigazione strettamente necessari, preferenze linguistiche e recapiti condivisi volontariamente tramite corrispondenza email.',
          },
        },
        {
          number: '03',
          title: { en: 'Purpose & Legal Compliance', it: 'Finalità e Conformità Legale' },
          body: {
            en: 'Personal information is safeguarded in alignment with applicable Pakistani electronic data protection principles (including PECA 2016 safeguards) and consumer protection standards to respond to inquiries and secure our platform.',
            it: 'I dati personali sono tutelati in conformità ai principi pakistani sulla protezione dei dati elettronici (incluse le garanzie PECA 2016) e alle norme a tutela dei consumatori.',
          },
        },
        {
          number: '04',
          title: { en: 'External Storefront & Payments', it: 'Storefront Esterno e Pagamenti' },
          body: {
            en: `Online retail orders in PKR are completed on our dedicated commerce storefront (${BRAND_TEMPLATE.externalShopUrl}). Payment credentials and shipping records are governed by the storefront’s checkout privacy and security notices.`,
            it: `Gli ordini online in PKR vengono completati sul nostro storefront dedicato (${BRAND_TEMPLATE.externalShopUrl}). Pagamenti e spedizioni sono regolati dalle relative informative di sicurezza.`,
          },
        },
        {
          number: '05',
          title: { en: 'Cookie Policy', it: 'Informativa sui Cookie' },
          body: {
            en: 'This website uses strictly necessary functional storage (such as your cookie consent choice) and optional anonymized analytics only when explicitly permitted.',
            it: 'Questo sito utilizza esclusivamente archiviazione tecnica necessaria (come la scelta sul consenso) e analisi anonimizzate opzionali solo previo consenso esplicito.',
          },
        },
        {
          number: '06',
          title: { en: 'Data Retention', it: 'Conservazione dei Dati' },
          body: {
            en: 'Correspondence and inquiry records are retained only for as long as needed to fulfill customer support, wholesale fulfillment, or statutory tax and business record obligations in Pakistan.',
            it: 'I dati di corrispondenza sono conservati solo per il tempo necessario all’evasione delle richieste o agli obblighi fiscali e societari vigenti in Pakistan.',
          },
        },
        {
          number: '07',
          title: { en: 'Your Rights & Requests', it: 'Diritti dell’Utente' },
          body: {
            en: `You may request access, correction, or deletion of your personal contact data at any time by writing to ${BRAND_TEMPLATE.email}.`,
            it: `Puoi richiedere in qualsiasi momento l’accesso, la rettifica o la cancellazione dei tuoi dati scrivendo a ${BRAND_TEMPLATE.email}.`,
          },
        },
      ],
    },
  },
];

export const siteConfigData = {
  key: 'main',
  brandName: BRAND_TEMPLATE.brandName,
  legalEntity: BRAND_TEMPLATE.legalEntity,
  vatNumber: BRAND_TEMPLATE.taxId,
  copyrightYear: BRAND_TEMPLATE.copyrightYear,
  externalShopUrl: BRAND_TEMPLATE.externalShopUrl,
  instagramUrl: BRAND_TEMPLATE.instagramUrl,
  instagramHandle: BRAND_TEMPLATE.instagramHandle,
  email: BRAND_TEMPLATE.email,
  phone: BRAND_TEMPLATE.phone,
  theme: { ...BRAND_TEMPLATE.theme },
  branding: {
    headerLogoUrl: '',
    faviconUrl: BRAND_TEMPLATE.assets.faviconUrl,
    defaultSeo: {
      title: { ...BRAND_TEMPLATE.seo.title },
      description: { ...BRAND_TEMPLATE.seo.description },
    },
  },
  preloader: {
    enabled: true,
    images: [
      '/assets/svg/fruit-orange.svg',
      '/assets/svg/fruit-strawberry.svg',
      '/assets/svg/fruit-mulberry.svg',
      '/assets/svg/fruit-orange.svg',
      '/assets/svg/fruit-strawberry.svg',
    ],
  },
  designerCredit: {
    label: { ...BRAND_TEMPLATE.designerCredit.label },
    name: BRAND_TEMPLATE.designerCredit.name,
    url: BRAND_TEMPLATE.designerCredit.url,
  },
  offices: {
    registered: {
      label: { ...BRAND_TEMPLATE.offices.registered.label },
      address: BRAND_TEMPLATE.offices.registered.address,
    },
    operational: {
      label: { ...BRAND_TEMPLATE.offices.operational.label },
      address: BRAND_TEMPLATE.offices.operational.address,
    },
  },
  navigation: {
    menuLabel: { en: 'MENU', it: 'MENU' },
    closeLabel: { en: 'CLOSE', it: 'CHIUDI' },
    primary: [
      { key: 'home', label: { en: 'HOME', it: 'HOME' }, path: { en: '/en', it: '/' } },
      { key: 'pantry', label: { en: 'APOTHECARY', it: 'BOTANICA' }, path: { en: '/en/dispensa', it: '/dispensa' } },
      { key: 'production', label: { en: 'HARVEST', it: 'RACCOLTO' }, path: { en: '/en/produzione', it: '/produzione' } },
      { key: 'experience', label: { en: 'RITUALS', it: 'RITUALI' }, path: { en: '/en/experience', it: '/experience' } },
    ],
    secondary: [
      { key: 'about', label: { en: 'Heritage', it: 'Storia' }, path: { en: '/en/chi-siamo', it: '/chi-siamo' }, external: false },
      { key: 'contacts', label: { en: 'Contacts', it: 'Contatti' }, path: { en: '/en/contatti', it: '/contatti' }, external: false },
      {
        key: 'shop',
        label: { en: 'Shop', it: 'Shop' },
        path: { en: BRAND_TEMPLATE.externalShopUrl, it: BRAND_TEMPLATE.externalShopUrl },
        external: true,
      },
    ],
    privacy: { label: { en: 'Privacy & Cookies', it: 'Privacy & Cookie' }, path: { en: '/en/privacy', it: '/privacy' } },
  },
  footer: {
    logotipoUrl: BRAND_TEMPLATE.assets.logotipoUrl,
    simboloUrl: BRAND_TEMPLATE.assets.simboloUrl,
    followUsLabel: { en: 'Follow us', it: 'Seguici' },
    inquiryPrompt: {
      en: `Do you have a question or would you like to explore our botanicals? Drop us a line—we would be delighted to share the story of ${BRAND_TEMPLATE.brandName}.`,
      it: `Hai domande o vuoi scoprire i nostri cosmetici botanici? Scrivici, saremo felici di raccontarti tutto su ${BRAND_TEMPLATE.brandName}.`,
    },
  },
  cookieConsent: {
    pillLabel: { en: 'Privacy & Cookies', it: 'Privacy & Cookie' },
    modalTitle: { en: 'Cookie Preferences', it: 'Preferenze Cookie' },
    modalBody: {
      en: 'We use essential technical cookies to ensure smooth browsing and optional analytics cookies to understand site performance.',
      it: 'Utilizziamo cookie tecnici essenziali per garantire una navigazione fluida e cookie analitici opzionali.',
    },
    acceptAll: { en: 'Accept all', it: 'Accetta tutti' },
    essentialOnly: { en: 'Essential only', it: 'Solo essenziali' },
    savedStatus: { en: 'Preference saved', it: 'Preferenza salvata' },
  },
  uiLabels: {
    pantry: {
      weightsTitle: { en: 'Available sizes', it: 'Formati disponibili' },
      discoverText: { en: '◆ DISCOVER THE FORMULA', it: '◆ SCOPRI LA FORMULA' },
      monoPackColProduct: { en: 'Amenity', it: 'Prodotto' },
      monoPackColShelfLife: { en: 'Shelf life', it: 'Conservazione' },
      monoPackColWeight: { en: 'Size', it: 'Formato' },
    },
    productDetail: {
      originBadge: { ...BRAND_TEMPLATE.originBadge },
      ingredientsPrefix: { en: 'Ingredients:', it: 'Ingredienti:' },
      usefulTipsLabel: { en: 'RITUAL & USAGE', it: 'CONSIGLI D’USO' },
      availableWeightsLabel: { en: 'AVAILABLE SIZES', it: 'FORMATI DISPONIBILI' },
      shelfLifeLabel: { en: 'SHELF LIFE', it: 'CONSERVAZIONE' },
      galleryTitle: { en: 'Photo gallery', it: 'Galleria fotografica' },
      otherProductsTitle: { en: 'More from the apothecary', it: 'Altri prodotti botanici' },
      backToPantryLabel: { en: 'Back to Apothecary', it: 'Torna alla Botanica' },
    },
    production: {
      citrusColVariety: { en: 'Botanical', it: 'Varietà' },
      citrusColAvailability: { en: 'Harvest Window', it: 'Disponibilità' },
      citrusColFormat: { en: 'Crate', it: 'Formato' },
      citrusGalleryTitle: { en: 'Orchard gallery', it: 'Galleria Frutteto' },
      nutsColProduct: { en: 'Ingredient', it: 'Prodotto' },
      nutsColPackaging: { en: 'Packaging', it: 'Confezionamento' },
      nutsColFormat: { en: 'Format', it: 'Formato' },
      nutsGalleryTitle: { en: 'Cold-press gallery', it: 'Galleria Spremitura' },
    },
  },
};
