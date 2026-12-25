import { redirect } from 'next/navigation';
import { requireAdminUser } from '@/lib/server-auth';
import AdminDashboardClient from '@/components/admin/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (process.env.DATABASE_URL) {
    const admin = await requireAdminUser();
    if (!admin) {
      redirect('/admin/login');
    }
  }

  return <AdminDashboardClient />;
}
