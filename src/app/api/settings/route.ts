import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdminUser } from '@/lib/server-auth';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const key = searchParams.get('key');

    if (key) {
      const setting = await prisma.siteSetting.findUnique({ where: { key } });
      return NextResponse.json({
        key,
        value: setting ? JSON.parse(setting.valueJson) : null,
      });
    }

    const all = await prisma.siteSetting.findMany();
    const settings: Record<string, unknown> = {};
    for (const s of all) {
      try {
        settings[s.key] = JSON.parse(s.valueJson);
      } catch {
        settings[s.key] = s.valueJson;
      }
    }
    return NextResponse.json({ settings });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load settings' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const admin = await requireAdminUser();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const key = String(body?.key || '').trim();
    if (!key) {
      return NextResponse.json({ error: 'Setting key is required.' }, { status: 400 });
    }

    const valueJson = JSON.stringify(body?.value ?? null);
    const saved = await prisma.siteSetting.upsert({
      where: { key },
      update: { valueJson },
      create: { key, valueJson },
    });
    return NextResponse.json({ key: saved.key, value: JSON.parse(saved.valueJson) });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to save setting' },
      { status: 500 }
    );
  }
}
