// ============================================================================
// ARABIAN MOGHAT (العربية للمغات) — PRODUCTION POSTGRESQL SEEDING SCRIPT
// Removes any test/seeded user accounts and seeds only official Products,
// Store Branches, and Contact Configuration into PostgreSQL.
// ============================================================================

import fs from 'node:fs';
import path from 'node:path';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient, ProductCategory } from '@prisma/client';
import {
  INITIAL_INVENTORY,
  INITIAL_CONTACT_SETTINGS,
} from '../src/store/useAppStore';

function resolveDatabaseUrl(): string {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  const envFiles = ['.env.local', '.env.development', '.env'];
  for (const file of envFiles) {
    const fullPath = path.join(process.cwd(), file);
    if (fs.existsSync(fullPath)) {
      const content = fs.readFileSync(fullPath, 'utf-8');
      const match = content.match(/^\s*DATABASE_URL\s*=\s*["']?([^"'\r\n]+)["']?/m);
      if (match && match[1]) {
        process.env.DATABASE_URL = match[1].trim();
        return process.env.DATABASE_URL;
      }
    }
  }

  return 'postgresql://postgres:postgres@localhost:5432/arabian_moghat?schema=public';
}

async function main() {
  const connectionString = resolveDatabaseUrl();
  console.log('🌱 Connecting to PostgreSQL...');
  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  try {
    // 1. Remove any pre-seeded / demo user accounts so only real registered users exist
    const deletedUsers = await prisma.user.deleteMany({
      where: {
        id: {
          in: [
            'usr-admin-01',
            'usr-mgr-02',
            'usr-vip-03',
            'usr-cust-04',
            'usr-cust-05',
          ],
        },
      },
    });
    console.log(`🧹 Cleaned ${deletedUsers.count} seeded test user accounts from public."User".`);

    // 2. Seed Products with OCC Version & Stock
    console.log(`📦 Upserting ${INITIAL_INVENTORY.length} Products into PostgreSQL...`);
    const categoryMap: Record<string, ProductCategory> = {
      moghat: ProductCategory.MOGHAT,
      slimming: ProductCategory.SLIMMING,
      drinks: ProductCategory.DRINKS,
      bundles: ProductCategory.BUNDLES,
    };

    for (const p of INITIAL_INVENTORY) {
      await prisma.product.upsert({
        where: { code: p.code },
        update: {
          category: categoryMap[p.category] || ProductCategory.MOGHAT,
          image: p.image,
          accentColor: p.accentColor,
          priceEGP: p.priceEGP,
          oldPriceEGP: p.oldPriceEGP ?? null,
          weightGrams: p.weightGrams,
          stockCount: p.stockCount,
          inStock: p.stockCount > 0,
          isFeatured: Boolean(p.isFeatured),
          nameAr: p.ar.name,
          subtitleAr: p.ar.subtitle,
          descAr: p.ar.description,
          nameEn: p.en.name,
          subtitleEn: p.en.subtitle,
          descEn: p.en.description,
        },
        create: {
          id: p.id,
          code: p.code,
          category: categoryMap[p.category] || ProductCategory.MOGHAT,
          image: p.image,
          accentColor: p.accentColor,
          priceEGP: p.priceEGP,
          oldPriceEGP: p.oldPriceEGP ?? null,
          weightGrams: p.weightGrams,
          stockCount: p.stockCount,
          reservedStock: 0,
          version: p.version,
          inStock: p.stockCount > 0,
          isFeatured: Boolean(p.isFeatured),
          nameAr: p.ar.name,
          subtitleAr: p.ar.subtitle,
          descAr: p.ar.description,
          nameEn: p.en.name,
          subtitleEn: p.en.subtitle,
          descEn: p.en.description,
        },
      });
    }

    // 3. Seed Store Branches
    console.log(`📍 Upserting ${INITIAL_CONTACT_SETTINGS.branches.length} Store Branches...`);
    for (const b of INITIAL_CONTACT_SETTINGS.branches) {
      await prisma.storeBranch.upsert({
        where: { id: b.id },
        update: {
          googleMapsUrl: b.googleMapsUrl,
          embedQuery: b.embedQuery,
          phone: b.phone,
          whatsapp: b.whatsapp,
          hoursAr: b.hoursAr,
          hoursEn: b.hoursEn,
          nameAr: b.ar.name,
          districtAr: b.ar.district,
          addressAr: b.ar.address,
          badgeAr: b.ar.badge,
          nameEn: b.en.name,
          districtEn: b.en.district,
          addressEn: b.en.address,
          badgeEn: b.en.badge,
          isActive: true,
        },
        create: {
          id: b.id,
          googleMapsUrl: b.googleMapsUrl,
          embedQuery: b.embedQuery,
          phone: b.phone,
          whatsapp: b.whatsapp,
          hoursAr: b.hoursAr,
          hoursEn: b.hoursEn,
          nameAr: b.ar.name,
          districtAr: b.ar.district,
          addressAr: b.ar.address,
          badgeAr: b.ar.badge,
          nameEn: b.en.name,
          districtEn: b.en.district,
          addressEn: b.en.address,
          badgeEn: b.en.badge,
          isActive: true,
        },
      });
    }

    // 4. Seed SiteContactConfig Singleton
    console.log('📞 Upserting SiteContactConfig...');
    await prisma.siteContactConfig.upsert({
      where: { id: 'singleton' },
      update: {
        hotlinePrimary: INITIAL_CONTACT_SETTINGS.hotlinePrimary,
        hotlineSecondary: INITIAL_CONTACT_SETTINGS.hotlineSecondary,
        emailInfo: INITIAL_CONTACT_SETTINGS.emailInfo,
        emailSales: INITIAL_CONTACT_SETTINGS.emailSales,
        whatsappNumber: INITIAL_CONTACT_SETTINGS.whatsappNumber,
        facebookUrl: INITIAL_CONTACT_SETTINGS.facebookUrl,
        instagramUrl: INITIAL_CONTACT_SETTINGS.instagramUrl,
        youtubeUrl: INITIAL_CONTACT_SETTINGS.youtubeUrl,
        tiktokUrl: INITIAL_CONTACT_SETTINGS.tiktokUrl,
        attributesJson: JSON.stringify(INITIAL_CONTACT_SETTINGS.attributes),
      },
      create: {
        id: 'singleton',
        hotlinePrimary: INITIAL_CONTACT_SETTINGS.hotlinePrimary,
        hotlineSecondary: INITIAL_CONTACT_SETTINGS.hotlineSecondary,
        emailInfo: INITIAL_CONTACT_SETTINGS.emailInfo,
        emailSales: INITIAL_CONTACT_SETTINGS.emailSales,
        whatsappNumber: INITIAL_CONTACT_SETTINGS.whatsappNumber,
        facebookUrl: INITIAL_CONTACT_SETTINGS.facebookUrl,
        instagramUrl: INITIAL_CONTACT_SETTINGS.instagramUrl,
        youtubeUrl: INITIAL_CONTACT_SETTINGS.youtubeUrl,
        tiktokUrl: INITIAL_CONTACT_SETTINGS.tiktokUrl,
        attributesJson: JSON.stringify(INITIAL_CONTACT_SETTINGS.attributes),
      },
    });

    console.log('✅ Database ready: 0 seeded users (clean for real signup), 16 products, 2 branches.');
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

main().catch((err) => {
  console.error('❌ Seed error:', err);
  process.exit(1);
});
