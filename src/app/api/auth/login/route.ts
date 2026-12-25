import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createSessionForUser, verifyPassword } from '@/lib/server-auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const identifier = String(body?.email || body?.identifier || '').trim().toLowerCase();
    const password = String(body?.password || '');

    if (!identifier || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: identifier }, { username: identifier }],
      },
    });

    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 });
    }

    if (user.status !== 'active') {
      return NextResponse.json({ error: 'Account is inactive.' }, { status: 403 });
    }

    await createSessionForUser(user.id);
    const { passwordHash: _ignored, ...safeUser } = user;
    return NextResponse.json({ user: safeUser });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Login failed.' },
      { status: 500 }
    );
  }
}
