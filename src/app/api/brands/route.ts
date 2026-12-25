import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdminUser } from '@/lib/server-auth';

export async function GET() {
  try {
    const brands = await prisma.brand.findMany({ orderBy: { name: 'asc' } });
    return NextResponse.json({ brands });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch brands' },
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
      return NextResponse.json({ error: 'Brand name is required.' }, { status: 400 });
    }

    const brand = await prisma.brand.upsert({
      where: { slug },
      update: {
        name,
        logo: String(body.logo || ''),
        category: String(body.category || 'Electronics'),
        verified: Boolean(body.verified ?? true),
        status: String(body.status || 'active'),
      },
      create: {
        name,
        slug,
        logo: String(body.logo || ''),
        category: String(body.category || 'Electronics'),
        verified: Boolean(body.verified ?? true),
        status: String(body.status || 'active'),
      },
    });
    return NextResponse.json({ brand }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to save brand' },
      { status: 500 }
    );
  }
}
