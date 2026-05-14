"use client";

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { apiUrl } from '../../lib/api';

const VerifyEmailPage = () => {
  const params = useSearchParams();
  const router = useRouter();
  const [message, setMessage] = useState('Verifying...');

  useEffect(() => {
    const token = params.get('token');
    if (!token) {
      setMessage('Invalid verification link');
      return;
    }
    fetch(apiUrl(`/auth/verify-email?token=${token}`))
      .then(res => res.json())
      .then(data => {
        if (data.message) {
          setMessage('Email verified successfully! Redirecting to login...');
          setTimeout(() => router.push('/signin'), 3000);
        } else {
          setMessage('Verification failed');
        }
      })
      .catch(() => setMessage('Verification failed'));
  }, [params]);

  return (
    <main style={{ padding: '4rem', textAlign: 'center' }}>
      <h1>{message}</h1>
    </main>
  );
};

export default VerifyEmailPage;
