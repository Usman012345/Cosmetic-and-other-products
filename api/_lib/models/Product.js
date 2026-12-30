import mongoose from 'mongoose';

const localizedStringSchema = new mongoose.Schema(
  {
    en: { type: String, default: '' },
    it: { type: String, default: '' },
  },
  { _id: false }
);

const variantSchema = new mongoose.Schema(
  {
    size: { type: String, default: '' },
    pricePkr: { type: Number, default: 0 },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    category: {
      type: String,
      required: true,
      index: true,
    },
    categoryLabel: { type: localizedStringSchema, default: () => ({ en: '', it: '' }) },
    name: { type: localizedStringSchema, required: true },
    shortLabel: { type: localizedStringSchema, default: () => ({ en: '', it: '' }) },
    description: { type: localizedStringSchema, default: () => ({ en: '', it: '' }) },
    ingredients: { type: localizedStringSchema, default: () => ({ en: '', it: '' }) },
    usefulTips: { type: localizedStringSchema, default: () => ({ en: '', it: '' }) },
    availableWeights: [{ type: String }],
    pricePkr: { type: Number, default: 0 },
    variants: { type: [variantSchema], default: [] },
    shelfLife: { type: localizedStringSchema, default: () => ({ en: '', it: '' }) },
    jarBaseImage: { type: String, default: '' },
    jarLabelImage: { type: String, default: '' },
    cardImage: { type: String, default: '' },
    galleryImages: [{ type: String }],
    labelAccent: { type: String, default: '#e94e1b' },
    labelBg: { type: String, default: '#fdf3eb' },
    featuredInHomeMarquee: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
