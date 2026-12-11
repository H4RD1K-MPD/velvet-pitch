'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { routes } from '@/lib/routes';

export default function ForgotPasswordRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace(routes.forgot);
  }, [router]);
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${routes.forgot}`} />
      <p className="p-8 text-center text-body">
        Redirecting… <a href={routes.forgot} className="underline">Continue to password reset</a>
      </p>
    </>
  );
}
