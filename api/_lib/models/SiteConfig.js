import mongoose from 'mongoose';
import { BRAND_TEMPLATE } from '../../../shared/brandTemplate.js';

const siteConfigSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'main' },
    brandName: { type: String, default: BRAND_TEMPLATE.brandName },
    legalEntity: { type: String, default: BRAND_TEMPLATE.legalEntity },
    vatNumber: { type: String, default: BRAND_TEMPLATE.taxId },
    copyrightYear: { type: String, default: BRAND_TEMPLATE.copyrightYear },
    externalShopUrl: { type: String, default: BRAND_TEMPLATE.externalShopUrl },
    instagramUrl: { type: String, default: BRAND_TEMPLATE.instagramUrl },
    instagramHandle: { type: String, default: BRAND_TEMPLATE.instagramHandle },
    email: { type: String, default: BRAND_TEMPLATE.email },
    phone: { type: String, default: BRAND_TEMPLATE.phone },
    theme: {
      colorOrange: { type: String, default: BRAND_TEMPLATE.theme.colorOrange },
      colorBorder: { type: String, default: BRAND_TEMPLATE.theme.colorBorder },
      colorWhite: { type: String, default: BRAND_TEMPLATE.theme.colorWhite },
      colorYellow: { type: String, default: BRAND_TEMPLATE.theme.colorYellow },
      colorCardPeach: { type: String, default: BRAND_TEMPLATE.theme.colorCardPeach },
      colorSurfaceSolid: { type: String, default: BRAND_TEMPLATE.theme.colorSurfaceSolid },
      borderRadius: { type: String, default: BRAND_TEMPLATE.theme.borderRadius },
    },
    branding: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    preloader: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    uiLabels: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    designerCredit: {
      label: { en: String, it: String },
      name: { type: String, default: BRAND_TEMPLATE.designerCredit.name },
      url: { type: String, default: BRAND_TEMPLATE.designerCredit.url },
    },
    offices: {
      registered: {
        label: { en: String, it: String },
        address: { type: String, default: BRAND_TEMPLATE.offices.registered.address },
      },
      operational: {
        label: { en: String, it: String },
        address: { type: String, default: BRAND_TEMPLATE.offices.operational.address },
      },
    },
    navigation: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    footer: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    cookieConsent: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

export const SiteConfig =
  mongoose.models.SiteConfig || mongoose.model('SiteConfig', siteConfigSchema);
