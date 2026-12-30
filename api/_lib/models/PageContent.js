import mongoose from 'mongoose';

const pageContentSchema = new mongoose.Schema(
  {
    pageKey: {
      type: String,
      required: true,
      unique: true,
      enum: ['home', 'pantry', 'production', 'experience', 'about', 'contacts', 'privacy'],
    },
    seo: {
      title: { en: String, it: String },
      description: { en: String, it: String },
    },
    hero: {
      title: { en: String, it: String },
      subtitle: { en: String, it: String },
      coverImage: { type: String, default: '' },
    },
    intro: {
      text: { en: String, it: String },
      subtext: { en: String, it: String },
    },
    sections: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

export const PageContent =
  mongoose.models.PageContent || mongoose.model('PageContent', pageContentSchema);
