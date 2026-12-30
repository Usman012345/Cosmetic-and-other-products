import 'dotenv/config';
import mongoose from 'mongoose';
import { Product } from './models/Product.js';
import { MonoPackItem } from './models/MonoPackItem.js';
import { PageContent } from './models/PageContent.js';
import { SiteConfig } from './models/SiteConfig.js';
import { productsData, monoPackData, pagesData, siteConfigData } from './data/seedData.js';

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bagh_e_gul_apothecary';
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('Connected to MongoDB for seeding...');

    for (const product of productsData) {
      await Product.findOneAndUpdate(
        { slug: product.slug },
        { $set: product },
        { upsert: true, new: true }
      );
    }

    for (const item of monoPackData) {
      await MonoPackItem.findOneAndUpdate(
        { slug: item.slug },
        { $set: item },
        { upsert: true, new: true }
      );
    }

    for (const page of pagesData) {
      await PageContent.findOneAndUpdate(
        { pageKey: page.pageKey },
        { $set: page },
        { upsert: true, new: true }
      );
    }

    await SiteConfig.findOneAndUpdate(
      { key: siteConfigData.key },
      { $set: siteConfigData },
      { upsert: true, new: true }
    );

    await mongoose.disconnect();
    console.log('Database seeded successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

seed();
