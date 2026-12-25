import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createSessionForUser, hashPassword } from '@/lib/server-auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim().toLowerCase();
    const password = String(body?.password || '');
    const rawUsername = String(body?.username || email.split('@')[0] || 'hunter')
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, '_');

    if (!name || !email || password.length < 6) {
      return NextResponse.json(
        { error: 'Name, valid email, and password (min 6 chars) are required.' },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findFirst({
      where: { OR: [{ email }, { username: rawUsername }] },
    });

    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email or username already exists.' },
        { status: 409 }
      );
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        username: `${rawUsername}_${Date.now().toString().slice(-3)}`,
        passwordHash: hashPassword(password),
        role: 'user',
        karma: 50,
        status: 'active',
      },
    });

    await createSessionForUser(user.id);
    const { passwordHash: _ignored, ...safeUser } = user;
    return NextResponse.json({ user: safeUser }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Signup failed.' },
      { status: 500 }
    );
  }
}
