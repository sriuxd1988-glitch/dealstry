import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const voteType = body?.voteType === 'meh' ? 'meh' : 'steal';
    const delta = body?.delta === -1 ? -1 : 1;

    const deal = await prisma.deal.findFirst({
      where: { OR: [{ id }, { slug: id }] },
    });
    if (!deal) {
      return NextResponse.json({ error: 'Deal not found' }, { status: 404 });
    }

    const updated = await prisma.deal.update({
      where: { id: deal.id },
      data:
        voteType === 'steal'
          ? { stealVotes: Math.max(0, deal.stealVotes + delta) }
          : { mehVotes: Math.max(0, deal.mehVotes + delta) },
    });

    if (delta === 1) {
      await prisma.dealVote.create({
        data: { dealId: deal.id, voteType },
      });
    }

    return NextResponse.json({
      stealVotes: updated.stealVotes,
      mehVotes: updated.mehVotes,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to record vote' },
      { status: 500 }
    );
  }
}
