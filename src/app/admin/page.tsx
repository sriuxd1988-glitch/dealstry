import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { requireAdminUser } from '@/lib/server-auth';
import AdminDashboardClient from '@/components/admin/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (process.env.DATABASE_URL) {
    const admin = await requireAdminUser();
    if (!admin) {
      const hdrs = await headers();
      const host = (hdrs.get('x-forwarded-host') || hdrs.get('host') || '').toLowerCase();
      redirect(host.startsWith('admin.') ? '/login' : '/admin/login');
    }
  }

  return <AdminDashboardClient />;
}
