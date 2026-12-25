import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const dealId = String(body?.dealId || '').trim();
    const subId = String(body?.subId || 'web');
    if (!dealId) {
      return NextResponse.json({ error: 'dealId is required' }, { status: 400 });
    }

    await prisma.clickEvent.create({
      data: {
        dealId,
        subId,
        userAgent: request.headers.get('user-agent') || undefined,
      },
    }).catch(() => {});

    await prisma.deal.update({
      where: { id: dealId },
      data: { clicksCount: { increment: 1 } },
    }).catch(() => {});

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
