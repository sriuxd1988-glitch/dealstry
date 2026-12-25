import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdminUser } from '@/lib/server-auth';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search')?.trim() || '';
    const store = searchParams.get('store')?.trim() || '';
    const category = searchParams.get('category')?.trim() || '';
    const status = searchParams.get('status')?.trim() || 'published';

    const deals = await prisma.deal.findMany({
      where: {
        ...(status !== 'all' ? { status } : {}),
        ...(search
          ? {
              OR: [
                { title: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
              ],
            }
          : {}),
        ...(store ? { store: { slug: store } } : {}),
        ...(category ? { category: { slug: category } } : {}),
      },
      include: {
        store: true,
        brand: true,
        category: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ deals });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch deals' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const admin = await requireAdminUser();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = String(body?.title || '').trim();
    const currentPrice = Number(body?.currentPrice);
    const mrp = Number(body?.mrp);
    if (!title || !Number.isFinite(currentPrice) || !Number.isFinite(mrp) || currentPrice <= 0 || mrp <= 0) {
      return NextResponse.json({ error: 'Valid title, currentPrice, and mrp are required.' }, { status: 400 });
    }

    const slugBase = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const slug = body?.slug ? String(body.slug) : `${slugBase}-${Date.now().toString().slice(-4)}`;
    const discountPercentage =
      typeof body?.discountPercentage === 'number'
        ? body.discountPercentage
        : Math.max(0, Math.round(((mrp - currentPrice) / mrp) * 100));

    const deal = await prisma.deal.create({
      data: {
        title,
        slug,
        storeId: String(body.storeId),
        brandId: body.brandId ? String(body.brandId) : null,
        categoryId: String(body.categoryId),
        image: String(body.image || '/images/macbook-air-m2-starlight.jpg'),
        currentPrice,
        mrp,
        discountPercentage,
        couponCode: body.couponCode ? String(body.couponCode) : null,
        dealType: String(body.dealType || 'deal'),
        status: String(body.status || 'published'),
        verified: Boolean(body.verified ?? true),
        featured: Boolean(body.featured ?? false),
        trustScore: Number(body.trustScore || 95),
        outboundUrl: String(body.outboundUrl || 'https://dealstry.com'),
        description: String(body.description || title),
      },
      include: { store: true, brand: true, category: true },
    });

    return NextResponse.json({ deal }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create deal' },
      { status: 500 }
    );
  }
}
