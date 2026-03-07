"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Register.module.css";

const Register = () => {
    const [userType, setUserType] = useState<"candidate" | "company">("candidate");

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
                    <form className={styles.inputGrid} onSubmit={(e) => e.preventDefault()}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="fullname">Full Name</label>
                            <input type="text" id="fullname" placeholder="Abebe Bikila" required />
                        </div>

                        {userType === 'company' && (
                            <>
                                <div className={styles.inputGroup}>
                                    <label htmlFor="company">Company Name</label>
                                    <input type="text" id="company" placeholder="EthioGlobal Consultancy" required />
                                </div>
                                <div className={styles.uploadGroup}>
                                    <label className={styles.uploadLabel}>Supporting Documents (License, Registration)</label>
                                    <div className={styles.uploadArea} onClick={() => document.getElementById('fileUpload')?.click()}>
                                        <div className={styles.uploadIcon}>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
                                        </div>
                                        <span><b>Click to upload</b> or drag and drop</span>
                                        <span style={{ fontSize: '0.75rem', marginTop: '4px' }}>PDF, JPG or PNG (Max 10MB)</span>
                                        <input type="file" id="fileUpload" style={{ display: 'none' }} multiple />
                                    </div>
                                </div>
                            </>
                        )}

                        <div className={styles.inputGroup}>
                            <label htmlFor="email">Email Address</label>
                            <input type="email" id="email" placeholder="abebe@example.com" required />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="phone">Phone Number</label>
                            <input type="tel" id="phone" placeholder="+251 911 000 000" required />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="password">Password</label>
                            <input type="password" id="password" placeholder="••••••••" required />
                        </div>

                        <div className={styles.termsContainer}>
                            <input type="checkbox" id="terms" required />
                            <label htmlFor="terms">
                                I agree to the <Link href="/terms">Terms of Service</Link> and <Link href="/privacy">Privacy Policy</Link>.
                            </label>
                        </div>

                        <button type="submit" className={styles.registerSubmit}>
                            {userType === 'candidate' ? 'Create Candidate Account' : 'Register Consultancy Agency'}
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
                                alt="Fen Delala"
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