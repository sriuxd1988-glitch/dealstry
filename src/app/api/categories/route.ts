import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdminUser } from '@/lib/server-auth';

export async function GET() {
  try {
    const categories = await prisma.category.findMany({ orderBy: { displayOrder: 'asc' } });
    return NextResponse.json({ categories });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch categories' },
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
      return NextResponse.json({ error: 'Category name is required.' }, { status: 400 });
    }

    const category = await prisma.category.upsert({
      where: { slug },
      update: {
        name,
        iconName: String(body.iconName || 'Tag'),
        trending: Boolean(body.trending ?? false),
        status: String(body.status || 'active'),
        displayOrder: Number(body.displayOrder || 0),
      },
      create: {
        name,
        slug,
        iconName: String(body.iconName || 'Tag'),
        trending: Boolean(body.trending ?? false),
        status: String(body.status || 'active'),
        displayOrder: Number(body.displayOrder || 0),
      },
    });
    return NextResponse.json({ category }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to save category' },
      { status: 500 }
    );
  }
}
