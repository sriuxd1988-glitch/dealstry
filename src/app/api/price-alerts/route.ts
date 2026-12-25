import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const dealId = String(body?.dealId || '').trim();
    const targetPrice = Number(body?.targetPrice);
    const channel = String(body?.channel || 'email');
    const contact = String(body?.contact || '').trim();

    if (!dealId || !Number.isFinite(targetPrice) || targetPrice <= 0 || !contact) {
      return NextResponse.json(
        { error: 'Valid dealId, targetPrice, and contact are required.' },
        { status: 400 }
      );
    }

    const alert = await prisma.priceDropAlert.create({
      data: {
        dealId,
        targetPrice,
        channel,
        contact,
      },
    });

    return NextResponse.json({ alert }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create price alert' },
      { status: 500 }
    );
  }
}
