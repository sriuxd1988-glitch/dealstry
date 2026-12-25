import crypto from 'crypto';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@dealstry.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMeAdmin123!';

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: 'admin', status: 'active' },
    create: {
      name: 'Dealstry Admin',
      username: 'dealstry_admin',
      email: adminEmail,
      passwordHash: hashPassword(adminPassword),
      role: 'admin',
      karma: 1000,
      status: 'active',
    },
  });

  const stores = [
    {
      name: 'Myntra',
      slug: 'myntra',
      logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80',
      cashbackText: 'Up to 8.5% Cashback',
      dealCount: 142,
      featured: true,
      category: 'Fashion',
      websiteUrl: 'https://www.myntra.com',
      description: "India's leading fashion and lifestyle online destination.",
    },
    {
      name: 'Amazon India',
      slug: 'amazon',
      logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&auto=format&fit=crop&q=80',
      cashbackText: 'Up to 5% Rewards',
      dealCount: 384,
      featured: true,
      category: 'All Rounder',
      websiteUrl: 'https://www.amazon.in',
      description: 'Electronics, smartphones, groceries, and daily essentials with Prime delivery.',
    },
    {
      name: 'Flipkart',
      slug: 'flipkart',
      logo: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=120&auto=format&fit=crop&q=80',
      cashbackText: 'Flat ₹250 Off on SBI Cards',
      dealCount: 295,
      featured: true,
      category: 'Electronics & Mobiles',
      websiteUrl: 'https://www.flipkart.com',
      description: 'Discounts on electronics, laptops, home appliances, and festive sales.',
    },
    {
      name: 'Croma',
      slug: 'croma',
      logo: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&auto=format&fit=crop&q=80',
      cashbackText: 'Extra ₹1,500 Instant Bank Discount',
      dealCount: 89,
      featured: true,
      category: 'Electronics',
      websiteUrl: 'https://www.croma.com',
      description: 'Tata electronics retail store with instant bank card offers.',
    },
  ];

  for (const st of stores) {
    await prisma.store.upsert({
      where: { slug: st.slug },
      update: st,
      create: st,
    });
  }

  const brands = [
    { name: 'Sony', slug: 'sony', logo: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=120&auto=format&fit=crop&q=80', category: 'Electronics', verified: true },
    { name: 'Nike', slug: 'nike', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80', category: 'Footwear', verified: true },
    { name: 'Apple', slug: 'apple', logo: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=120&auto=format&fit=crop&q=80', category: 'Electronics', verified: true },
    { name: 'Samsung', slug: 'samsung', logo: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=120&auto=format&fit=crop&q=80', category: 'Smartphones', verified: true },
  ];

  for (const br of brands) {
    await prisma.brand.upsert({
      where: { slug: br.slug },
      update: br,
      create: br,
    });
  }

  const categories = [
    { name: 'Electronics', slug: 'electronics', iconName: 'Cpu', dealCount: 340, trending: true, displayOrder: 1 },
    { name: 'Fashion', slug: 'fashion', iconName: 'Shirt', dealCount: 280, trending: true, displayOrder: 2 },
    { name: 'Footwear', slug: 'footwear', iconName: 'Footprints', dealCount: 165, trending: true, displayOrder: 3 },
    { name: 'Home & Kitchen', slug: 'home-kitchen', iconName: 'Home', dealCount: 120, trending: false, displayOrder: 4 },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
  }

  const amazon = await prisma.store.findUnique({ where: { slug: 'amazon' } });
  const myntra = await prisma.store.findUnique({ where: { slug: 'myntra' } });
  const sony = await prisma.brand.findUnique({ where: { slug: 'sony' } });
  const apple = await prisma.brand.findUnique({ where: { slug: 'apple' } });
  const electronics = await prisma.category.findUnique({ where: { slug: 'electronics' } });

  if (amazon && myntra && sony && apple && electronics) {
    const deals = [
      {
        title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones (Black)',
        slug: 'sony-wh-1000xm5-headphones',
        storeId: myntra.id,
        brandId: sony.id,
        categoryId: electronics.id,
        image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80',
        currentPrice: 22490,
        mrp: 34990,
        discountPercentage: 36,
        couponCode: 'AUDIO500',
        dealType: 'loot',
        status: 'published',
        verified: true,
        featured: true,
        trustScore: 98,
        stealVotes: 1420,
        mehVotes: 110,
        isLoot: true,
        allTimeLow: true,
        outboundUrl: 'https://www.myntra.com',
        description: 'Industry-leading ANC headphones at an all-time low price.',
      },
      {
        title: 'Apple MacBook Air 13.6" M2 Chip (8GB RAM, 256GB SSD) - Starlight',
        slug: 'apple-macbook-air-m2',
        storeId: amazon.id,
        brandId: apple.id,
        categoryId: electronics.id,
        image: '/images/macbook-air-m2-starlight.jpg',
        currentPrice: 69990,
        mrp: 99900,
        discountPercentage: 30,
        couponCode: 'APPLENOV',
        dealType: 'price_drop',
        status: 'published',
        verified: true,
        featured: true,
        trustScore: 99,
        stealVotes: 980,
        mehVotes: 24,
        isLoot: false,
        allTimeLow: true,
        outboundUrl: 'https://www.amazon.in',
        description: 'M2 MacBook Air Starlight with instant bank discount.',
      },
    ];

    for (const d of deals) {
      await prisma.deal.upsert({
        where: { slug: d.slug },
        update: d,
        create: d,
      });
    }
  }

  console.log('Seed completed cleanly.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
