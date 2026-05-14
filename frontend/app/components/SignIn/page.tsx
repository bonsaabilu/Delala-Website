"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./SignIn.module.css";
import { apiUrl } from "../../../lib/api";

const SignIn = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const res = await fetch(apiUrl('/auth/login'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Login failed');
            }

            const data = await res.json();
            // Store token and user data
            localStorage.setItem("access_token", data.access_token);
            localStorage.setItem("user_role", data.role);
            localStorage.setItem("user_id", data.user.id);

            // Redirect based on role
            if (data.role === 'COMPANY') {
                router.push('/dashboard/company');
            } else if (data.role === 'ADMIN') {
                router.push('/dashboard/admin');
            } else {
                router.push('/dashboard/user');
            }

        } catch (err: any) {
            setError(err.message || 'Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className={styles.signInPage}>
            <div className={styles.signInCard}>
                {/* Info Panel Left */}
                <div className={styles.infoPanel}>
                    <div className={styles.infoTop}>
                        <Link href="/">
                            <Image
                                src="/images/logo.png"
                                alt="Bonsa Delala"
                                width={120}
                                height={35}
                                style={{ filter: 'brightness(0) invert(1)' }} /* White Logo version */
                            />
                        </Link>
                        <h2>Welcome Back to <span>Fenet Delala</span></h2>
                        <p>Sign in to continue exploring thousands of verified global opportunities in study and work.</p>
                    </div>
                </div>

                {/* Form Panel Right */}
                <div className={styles.formPanel}>
                    <header className={styles.formHeader}>
                        <h1>Sign In</h1>
                        <p>Access your candidate or company portal.</p>
                    </header>

                    {/* Social Auth */}
                    <div className={styles.socialAuth}>
                        <button className={styles.socialBtn}>
                            <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#fbc02d" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" /><path fill="#e53935" d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4c-7.307 0-13.791 3.911-17.694 10.691z" /><path fill="#4caf50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C10.042 39.939 16.51 44 24 44z" /><path fill="#1565c0" d="M43.611 20.083 43.595 20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" /></svg>
                            Google
                        </button>
                        <button className={styles.socialBtn}>
                            <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#0077B5" d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.29c0-1.81-1.13-2.63-2.77-2.63-1.63 0-2.31.85-2.71 1.48V10.5h-2.81c.04.79 0 7.5 0 7.5h2.81v-4.19c0-.22 0-.45.06-.61.18-.45.59-.91 1.28-.91 1 0 1.39.75 1.39 1.86v3.85h2.76M6.41 18h2.81V10.5H6.41V18m1.41-8.54a1.6 1.6 0 0 0 1.62-1.6c-.02-.89-.7-1.58-1.58-1.58-.89 0-1.57.7-1.57 1.58 0 .89.68 1.6 1.53 1.6z" /></svg>
                            LinkedIn
                        </button>
                    </div>

                    <div className={styles.divider}>
                        <span>Or use email account</span>
                    </div>

                    {/* Sign In Form */}
                    <form onSubmit={handleLogin}>
                        {error && <div style={{ color: '#ef4444', backgroundColor: '#fef2f2', padding: '0.75rem', borderRadius: '0.5rem', fontSize: '0.875rem', marginBottom: '1rem' }}>{error}</div>}
                        <div className={styles.inputGroup}>
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {/* Interactive Features for User Experience */}
                        <div className={styles.optionsRow}>
                            <label className={styles.rememberMe}>
                                <input type="checkbox" />
                                <span>Remember me</span>
                            </label>
                            <Link href="/forgot" className={styles.forgotPass}>Forgot Password?</Link>
                        </div>

                        <button
                            type="submit"
                            className={styles.loginSubmit}
                            disabled={loading}
                            style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                        >
                            {loading ? 'Processing...' : 'Sign In to Portal'}
                        </button>
                    </form>

                    <p style={{ textAlign: 'center', marginTop: '2rem', color: '#64748b', fontSize: '0.9rem' }}>
                        Don't have an account? <Link href="/register" style={{ color: '#0d9488', fontWeight: 800 }}>Create Account</Link>
                    </p>
                </div>
            </div>
        </main>
    );
};

export default SignIn;
