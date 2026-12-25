'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateStoreRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    // Seamlessly redirect to the split-screen dashboard view where sidebar remains intact
    router.replace('/admin?page=create-store');
  }, [router]);

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex items-center justify-center text-xs font-bold text-[#64748b]">
      Loading Add Store in Dashboard...
    </div>
  );
}
