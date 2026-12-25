import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionUser, requireAdminUser } from '@/lib/server-auth';

export async function GET() {
  const admin = await requireAdminUser();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const submissions = await prisma.submission.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ submissions });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch submissions' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const title = String(body?.title || '').trim();
    const storeName = String(body?.store || body?.storeName || '').trim();
    const url = String(body?.url || '').trim();
    const type = body?.type === 'coupon' ? 'coupon' : 'deal';

    if (!title || !storeName || !url) {
      return NextResponse.json(
        { error: 'Title, store, and URL are required.' },
        { status: 400 }
      );
    }

    const sessionUser = await getSessionUser();

    const submission = await prisma.submission.create({
      data: {
        type,
        title,
        storeName,
        brandName: body.brand ? String(body.brand) : null,
        category: String(body.category || 'Electronics'),
        url,
        description: body.desc ? String(body.desc) : null,
        coverImage: body.coverImage ? String(body.coverImage) : null,
        mrp: body.mrp !== undefined ? Number(body.mrp) : null,
        salePrice: body.salePrice !== undefined ? Number(body.salePrice) : null,
        discount: body.discount !== undefined ? Number(body.discount) : null,
        couponCode: body.couponCode ? String(body.couponCode).toUpperCase() : null,
        couponHeadline: body.couponHeadline ? String(body.couponHeadline) : null,
        submitterName: sessionUser?.username || String(body.username || 'community'),
        userId: sessionUser?.id || null,
        status: 'pending',
      },
    });

    if (sessionUser) {
      await prisma.user.update({
        where: { id: sessionUser.id },
        data: { karma: { increment: 50 } },
      }).catch(() => {});
    }

    return NextResponse.json({ submission }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to submit deal' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const admin = await requireAdminUser();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = String(body?.id || '');
    const status = body?.status === 'approved' ? 'approved' : 'rejected';
    if (!id) {
      return NextResponse.json({ error: 'Submission id is required.' }, { status: 400 });
    }

    const submission = await prisma.submission.update({
      where: { id },
      data: { status },
    });

    if (status === 'approved') {
      const store = await prisma.store.findFirst({
        where: { name: { equals: submission.storeName, mode: 'insensitive' } },
      }) ?? (await prisma.store.findFirst());
      const category = await prisma.category.findFirst({
        where: { name: { contains: submission.category.split(' ')[0], mode: 'insensitive' } },
      }) ?? (await prisma.category.findFirst());

      if (store && category) {
        const slugBase = submission.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        const mrp = submission.mrp || submission.salePrice || 1999;
        const sale = submission.salePrice || mrp;
        const discountPercentage = mrp > sale ? Math.round(((mrp - sale) / mrp) * 100) : 25;

        await prisma.deal.create({
          data: {
            title: submission.title,
            slug: `${slugBase}-${submission.id.slice(-4)}`,
            storeId: store.id,
            categoryId: category.id,
            image: submission.coverImage || '/images/macbook-air-m2-starlight.jpg',
            currentPrice: sale,
            mrp,
            discountPercentage,
            couponCode: submission.couponCode,
            dealType: submission.type,
            status: 'published',
            verified: true,
            trustScore: 95,
            outboundUrl: submission.url,
            description: submission.description || submission.title,
          },
        });
      }
    }

    return NextResponse.json({ submission });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update submission' },
      { status: 500 }
    );
  }
}
