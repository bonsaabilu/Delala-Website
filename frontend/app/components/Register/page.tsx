"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./Register.module.css";
import { apiUrl } from "../../../lib/api";

const Register = () => {
    const [userType, setUserType] = useState<"candidate" | "company">("candidate");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    // File state for preview
    const [licenseFile, setLicenseFile] = useState<File | null>(null);
    const [regFile, setRegFile] = useState<File | null>(null);

    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(false);

        const formData = new FormData(e.currentTarget);

        try {
            if (userType === 'candidate') {
                const payload = {
                    fullName: formData.get('fullName'),
                    email: formData.get('email'),
                    phone: formData.get('phone'),
                    password: formData.get('password'),
                    hasPassport: formData.get('hasPassport') === 'on',
                };

                const res = await fetch(apiUrl('/auth/register/user'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                });

                if (!res.ok) {
                    const errorData = await res.json();
                    throw new Error(errorData.message?.[0] || errorData.message || 'Registration failed');
                }

                // Auto-login logic for Candidate
                const data = await res.json();
                if (data.access_token) {
                    localStorage.setItem("access_token", data.access_token);
                    localStorage.setItem("user_role", data.role);
                    localStorage.setItem("user_id", data.user.id);

                    setSuccess(true);
                    setTimeout(() => {
                        router.push('/dashboard/user');
                    }, 1000);
                    return; // Prevent standard company flow Below
                }
            } else {
                if (!licenseFile || licenseFile.size === 0) {
                    throw new Error('License file is required');
                }

                const submitFormData = new FormData();
                submitFormData.append('companyName', formData.get('companyName') as string);
                submitFormData.append('email', formData.get('email') as string);
                submitFormData.append('phone', formData.get('phone') as string);
                submitFormData.append('password', formData.get('password') as string);
                const description = formData.get('description') as string;
                if (description) submitFormData.append('description', description);
                const logoUrl = formData.get('logoUrl') as string;
                if (logoUrl) submitFormData.append('logoUrl', logoUrl);
                const videoUrl = formData.get('videoUrl') as string;
                if (videoUrl) submitFormData.append('videoUrl', videoUrl);

                const countriesRaw = formData.get('countriesSupported') as string;
                if (countriesRaw) {
                    const countries = countriesRaw.split(',').map((c) => c.trim()).filter(c => c);
                    countries.forEach((c) => submitFormData.append('countriesSupported', c));
                }

                submitFormData.append('licenseFile', licenseFile);

                if (regFile && regFile.size > 0) {
                    submitFormData.append('registrationDocument', regFile);
                }

                const res = await fetch(apiUrl('/auth/register/company'), {
                    method: 'POST',
                    body: submitFormData,
                });

                if (!res.ok) {
                    const errorData = await res.json();
                    throw new Error(errorData.message?.[0] || errorData.message || 'Registration failed');
                }
            }

            // Redirect Companies to Sign In as they need Admin approval
            setSuccess(true);
            setTimeout(() => {
                router.push('/signin');
            }, 2000);

        } catch (err: any) {
            setError(err.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className={styles.registerPage}>
            {/* Background Orbs */}
            <div className={`${styles.bgDecoration} ${styles.decorTop}`} />
            <div className={`${styles.bgDecoration} ${styles.decorBottom}`} />

            <div className={styles.registerCard}>
                {/* Form Side (Now Left) */}
                <div className={styles.formSide}>
                    <header className={styles.formHeader}>
                        <h1>Create your account</h1>
                        <p>Join Fenet Delala today to explore global opportunities.</p>
                    </header>

                    {/* Role Selector */}
                    <div className={styles.roleSelector}>
                        <button
                            className={`${styles.roleBtn} ${userType === 'candidate' ? styles.roleBtnActive : ''}`}
                            onClick={() => setUserType('candidate')}
                        >
                            Candidate
                        </button>
                        <button
                            className={`${styles.roleBtn} ${userType === 'company' ? styles.roleBtnActive : ''}`}
                            onClick={() => setUserType('company')}
                        >
                            Consultancy
                        </button>
                    </div>

                    {/* Social Auth */}
                    <div className={styles.socialAuth}>
                        <button className={styles.socialBtn}>
                            <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#fbc02d" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" /><path fill="#e53935" d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4c-7.307 0-13.791 3.911-17.694 10.691z" /><path fill="#4caf50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C10.042 39.939 16.51 44 24 44z" /><path fill="#1565c0" d="M43.611 20.083 43.595 20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" /></svg>
                            Google
                        </button>
                        <button className={styles.socialBtn}>
                            <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#0077B5" d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.29c0-1.81-1.13-2.63-2.77-2.63-1.63 0-2.31.85-2.71 1.48V10.5h-2.81c.04.79 0 7.5 0 7.5h2.81v-4.19c0-.22 0-.45.06-.61.18-.45.59-.91 1.28-.91 1 0 1.39.75 1.39 1.86v3.85h2.76M6.41 18h2.81V10.5H6.41V18m1.41-8.54a1.6 1.6 0 0 0 1.62-1.6c-.02-.89-.7-1.58-1.58-1.58-.89 0-1.57.7-1.57 1.58 0 .89.68 1.6 1.53 1.6z" /></svg>
                            LinkedIn
                        </button>
                    </div>

                    <div className={styles.divider}>
                        <span>Or register with email</span>
                    </div>

                    {/* Registration Form */}
                    <form className={styles.inputGrid} onSubmit={handleSubmit}>
                        {error && <div style={{ color: '#ef4444', backgroundColor: '#fef2f2', padding: '0.75rem', borderRadius: '0.5rem', fontSize: '0.875rem', gridColumn: '1 / -1' }}>{error}</div>}
                        {success && <div style={{ color: '#10b981', backgroundColor: '#ecfdf5', padding: '0.75rem', borderRadius: '0.5rem', fontSize: '0.875rem', gridColumn: '1 / -1' }}>{userType === 'candidate' ? 'Registration successful! Taking you to your dashboard...' : 'Registration successful! Pending admin approval. Redirecting to sign-in...'}</div>}
                        {userType === 'candidate' && (
                            <div className={styles.inputGroup}>
                                <label htmlFor="fullName">Full Name</label>
                                <input type="text" id="fullName" name="fullName" placeholder="Abebe Bikila" required />
                            </div>
                        )}

                        {userType === 'company' && (
                            <div className={styles.inputGroup}>
                                <label htmlFor="companyName">Company Name</label>
                                <input type="text" id="companyName" name="companyName" placeholder="EthioGlobal Consultancy" required />
                            </div>
                        )}

                        <div className={styles.inputGroup}>
                            <label htmlFor="email">Email Address</label>
                            <input type="email" id="email" name="email" placeholder="abebe@example.com" required />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="phone">Phone Number</label>
                            <input type="tel" id="phone" name="phone" placeholder="+251 911 000 000" required />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="password">Password</label>
                            <input type="password" id="password" name="password" placeholder="••••••••" required />
                        </div>

                        {userType === 'candidate' && (
                            <div className={styles.termsContainer} style={{ marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                                <input type="checkbox" id="hasPassport" name="hasPassport" />
                                <label htmlFor="hasPassport">
                                    I have a valid passport
                                </label>
                            </div>
                        )}

                        {userType === 'company' && (
                            <>
                                <div className={styles.inputGroup}>
                                    <label htmlFor="countriesSupported">Countries Supported (comma separated)</label>
                                    <input type="text" id="countriesSupported" name="countriesSupported" placeholder="USA, Canada, UK" required />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label htmlFor="description">Company Description</label>
                                    <textarea id="description" name="description" placeholder="Brief profile of your consultancy"></textarea>
                                </div>
                                <div className={styles.inputGroup}>
                                    <label htmlFor="logoUrl">Logo URL (optional)</label>
                                    <input type="text" id="logoUrl" name="logoUrl" placeholder="https://" />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label htmlFor="videoUrl">Promo Video URL (optional)</label>
                                    <input type="text" id="videoUrl" name="videoUrl" placeholder="https://" />
                                </div>
                                <div className={styles.uploadGroup}>
                                    <label className={styles.uploadLabel}>License Document (Required)</label>
                                    <div className={styles.uploadArea} onClick={() => document.getElementById('licenseFile')?.click()}>
                                        {licenseFile && licenseFile.type.startsWith('image/') ? (
                                            <div style={{ marginTop: '0.5rem', marginBottom: '0.5rem', width: '100%', display: 'flex', justifyContent: 'center' }}>
                                                <img
                                                    src={URL.createObjectURL(licenseFile)}
                                                    alt="License Preview"
                                                    style={{ maxHeight: '120px', borderRadius: '0.375rem', objectFit: 'contain' }}
                                                />
                                            </div>
                                        ) : (
                                            <div className={styles.uploadIcon}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={licenseFile ? "#10b981" : "currentColor"} strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
                                            </div>
                                        )}
                                        <span>{licenseFile ? <b>{licenseFile.name}</b> : <b>Click to upload License</b>} {licenseFile ? '' : 'or drag and drop'}</span>
                                        {!licenseFile && <span style={{ fontSize: '0.75rem', marginTop: '4px' }}>PDF, JPG or PNG (Max 10MB)</span>}
                                        <input
                                            type="file"
                                            id="licenseFile"
                                            name="licenseFile"
                                            accept=".pdf, image/*"
                                            style={{ display: 'none' }}
                                            onChange={(e) => setLicenseFile(e.target.files?.[0] || null)}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className={styles.uploadGroup}>
                                    <label className={styles.uploadLabel}>Registration Document (Optional)</label>
                                    <div className={styles.uploadArea} onClick={() => document.getElementById('registrationDocument')?.click()}>
                                        {regFile && regFile.type.startsWith('image/') ? (
                                            <div style={{ marginTop: '0.5rem', marginBottom: '0.5rem', width: '100%', display: 'flex', justifyContent: 'center' }}>
                                                <img
                                                    src={URL.createObjectURL(regFile)}
                                                    alt="Registration Preview"
                                                    style={{ maxHeight: '120px', borderRadius: '0.375rem', objectFit: 'contain' }}
                                                />
                                            </div>
                                        ) : (
                                            <div className={styles.uploadIcon}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={regFile ? "#10b981" : "currentColor"} strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
                                            </div>
                                        )}
                                        <span>{regFile ? <b>{regFile.name}</b> : <b>Click to upload Registration</b>} {regFile ? '' : 'or drag and drop'}</span>
                                        {!regFile && <span style={{ fontSize: '0.75rem', marginTop: '4px' }}>PDF, JPG or PNG (Max 10MB)</span>}
                                        <input
                                            type="file"
                                            id="registrationDocument"
                                            name="registrationDocument"
                                            accept=".pdf, image/*"
                                            style={{ display: 'none' }}
                                            onChange={(e) => setRegFile(e.target.files?.[0] || null)}
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        <div className={styles.termsContainer}>
                            <input type="checkbox" id="terms" required />
                            <label htmlFor="terms">
                                I agree to the <Link href="/terms">Terms of Service</Link> and <Link href="/privacy">Privacy Policy</Link>.
                            </label>
                        </div>

                        <button type="submit" className={styles.registerSubmit} disabled={loading} style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}>
                            {loading ? 'Processing...' : (userType === 'candidate' ? 'Create Candidate Account' : 'Register Consultancy Agency')}
                        </button>
                    </form>

                    <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#64748b', fontSize: '0.9rem' }}>
                        Already have an account? <Link href="/signin" style={{ color: '#0d9488', fontWeight: 700 }}>Sign In</Link>
                    </p>
                </div>

                {/* Visual Side (Now Right) */}
                <div className={styles.visualSide}>
                    <div className={styles.visualHeader}>
                        <Link href="/">
                            <Image
                                src="/images/logo.png"
                                alt="Bonsa Delala"
                                width={120}
                                height={40}
                                style={{ filter: 'brightness(0) invert(1)' }} /* White version of logo */
                            />
                        </Link>
                        <h2>Join the <span>verified</span> global network.</h2>
                        <p>We connect ambitious Ethiopians with thousands of legitimate study and career opportunities abroad.</p>
                    </div>

                    <div className={styles.trustBadges}>
                        <div className={styles.badgeItem}>
                            <div className={styles.badgeIcon}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                            </div>
                            <div className={styles.badgeText}>
                                <b>100% Verified Agencies</b>
                                <span>Strict 48-hour document audit.</span>
                            </div>
                        </div>
                        <div className={styles.badgeItem}>
                            <div className={styles.badgeIcon}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                            </div>
                            <div className={styles.badgeText}>
                                <b>Zero Fraud Policy</b>
                                <span>Secure communication channel.</span>
                            </div>
                        </div>
                    </div>

                    <div style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
                        &copy; {new Date().getFullYear()} Fenet Delala Platform.
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Register;