import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdminUser } from '@/lib/server-auth';

export async function GET() {
  try {
    const stores = await prisma.store.findMany({
      orderBy: [{ featured: 'desc' }, { dealCount: 'desc' }],
    });
    return NextResponse.json({ stores });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch stores' },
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
    const name = String(body?.name || '').trim();
    const slug = String(body?.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
    if (!name || !slug) {
      return NextResponse.json({ error: 'Store name is required.' }, { status: 400 });
    }

    const store = await prisma.store.upsert({
      where: { slug },
      update: {
        name,
        logo: String(body.logo || ''),
        cashbackText: body.cashbackText ? String(body.cashbackText) : null,
        featured: Boolean(body.featured ?? false),
        status: String(body.status || 'active'),
        category: String(body.category || 'All Rounder'),
        websiteUrl: String(body.websiteUrl || 'https://dealstry.com'),
        description: body.description ? String(body.description) : null,
      },
      create: {
        name,
        slug,
        logo: String(body.logo || ''),
        cashbackText: body.cashbackText ? String(body.cashbackText) : null,
        featured: Boolean(body.featured ?? false),
        status: String(body.status || 'active'),
        category: String(body.category || 'All Rounder'),
        websiteUrl: String(body.websiteUrl || 'https://dealstry.com'),
        description: body.description ? String(body.description) : null,
      },
    });
    return NextResponse.json({ store }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to save store' },
      { status: 500 }
    );
  }
}
