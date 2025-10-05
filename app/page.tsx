'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // إعادة توجيه فوري إلى صفحة المنتج 1 (بدون أي شروط أوثنتيكيشن)
    router.push('/product/1');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div> {/* غيرت اللون إلى blue للتوافق مع Tailwind */}
    </div>
  );
}
