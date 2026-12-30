import mongoose from 'mongoose';

const localizedStringSchema = new mongoose.Schema(
  {
    en: { type: String, required: true },
    it: { type: String, required: true },
  },
  { _id: false }
);

const monoPackItemSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: localizedStringSchema, required: true },
    shelfLife: { type: localizedStringSchema, required: true },
    weight: { type: String, default: '30 ml' },
    pricePkr: { type: Number, default: 0 },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const MonoPackItem =
  mongoose.models.MonoPackItem || mongoose.model('MonoPackItem', monoPackItemSchema);
