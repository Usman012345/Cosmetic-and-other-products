/**
 * Single-source brand & white-label template configuration consumed by both
 * the React frontend (`src/`) and the unified Express/MongoDB backend (`api/_lib/`).
 *
 * To onboard a new client in <30 minutes, update this file and `api/_lib/data/seedData.js`,
 * swap the SVG brand marks in `public/assets/svg/`, and set `.env` secrets.
 */
export const BRAND_TEMPLATE = {
  id: 'bagh-e-gul',
  brandName: 'Bagh-e-Gul Apothecary',
  shortName: 'Bagh-e-Gul',
  legalEntity: 'Bagh-e-Gul Botanicals (Pvt.) Ltd.',
  taxId: 'NTN 0000000-0',
  copyrightYear: '©2026',
  currencyCode: 'PKR',
  currencyPrefix: 'PKR ',
  originBadge: {
    en: 'Crafted in Lahore – Pakistan',
    it: 'Prodotto a Lahore – Pakistan',
  },
  storagePrefix: 'apothecary',
  email: 'hello@baghegul.pk',
  phone: '+92 42 35750000',
  externalShopUrl: 'https://shop.baghegul.pk/',
  instagramUrl: 'https://www.instagram.com/baghegul.apothecary/',
  instagramHandle: '@baghegul.apothecary',
  designerCredit: {
    label: { en: 'Designed by', it: 'Progettato da' },
    name: 'Lahore Craft Studio',
    url: 'https://baghegul.pk/',
  },
  offices: {
    registered: {
      label: { en: 'Registered office', it: 'Sede legale' },
      address: '24-B Gulberg III, MM Alam Road · 54660 - Lahore',
    },
    operational: {
      label: { en: 'Operational office', it: 'Sede operativa' },
      address: 'Chak 12, Bedian Road Heritage Orchards · 54810 - Lahore',
    },
  },
  seo: {
    title: {
      en: 'Bagh-e-Gul Apothecary | Lahori Botanical Skincare & Heritage Orchards',
      it: 'Bagh-e-Gul Apothecary | Cosmetici Botanici e Frutteti di Lahore',
    },
    description: {
      en: 'Bagh-e-Gul Apothecary crafts cold-pressed botanical skincare, rose hydrosols, and orchard balms in Lahore.',
      it: 'Bagh-e-Gul Apothecary produce cosmetici botanici spremuti a freddo, idrolati di rosa e balsami di frutteto a Lahore.',
    },
  },
  assets: {
    faviconUrl: '/favicon.svg',
    ogImageUrl: '/og-cover.png',
    logotipoUrl: '/assets/svg/logotipo.svg',
    simboloUrl: '/assets/svg/simbolo.svg',
  },
  theme: {
    colorOrange: '#e94e1b',
    colorBorder: '#762530',
    colorWhite: '#fdf3eb',
    colorYellow: '#f39200',
    colorCardPeach: '#ffe9d7',
    colorSurfaceSolid: '#ffffff',
    borderRadius: '15px',
  },
};

export const STORAGE_KEYS = {
  adminToken: `${BRAND_TEMPLATE.storagePrefix}_admin_token`,
  cookieConsent: `${BRAND_TEMPLATE.storagePrefix}_cookie_consent_v1`,
  cmsSyncChannel: `${BRAND_TEMPLATE.storagePrefix}_cms_sync`,
  cmsUpdatedAt: `${BRAND_TEMPLATE.storagePrefix}_cms_updated_at`,
  backupFilePrefix: `${BRAND_TEMPLATE.storagePrefix}-site-backup`,
  blobPrefix: BRAND_TEMPLATE.id,
};
