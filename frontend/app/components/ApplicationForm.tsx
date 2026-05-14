"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import styles from './ApplicationForm.module.css';
import { apiUrl } from "../../lib/api";

interface ApplicationFormProps {
    type: "WORK" | "STUDY";
    companyId?: string;
}

type FormState = "idle" | "loading" | "success" | "error";

const DESTINATIONS = [
    "United States", "Canada", "United Kingdom", "Australia",
    "Germany", "France", "Netherlands", "Sweden", "Norway",
    "Finland", "Denmark", "Japan", "South Korea", "UAE", "Other"
];

const ApplicationForm: React.FC<ApplicationFormProps> = ({ type, companyId }) => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [destination, setDestination] = useState("");
    const [hasPassport, setHasPassport] = useState(false);
    const [formState, setFormState] = useState<FormState>("idle");
    const [errorMsg, setErrorMsg] = useState<string>("");
    const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

    useEffect(() => {
        const token = localStorage.getItem("access_token");
        setIsLoggedIn(!!token);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormState("loading");
        setErrorMsg("");
        try {
            const token = localStorage.getItem("access_token");
            const res = await fetch(apiUrl('/applications'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                body: JSON.stringify({ type, fullName, email, phone, destination, hasPassport, companyId }),
            });
            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.message || 'Submission failed. Please try again.');
            }
            setFormState("success");
        } catch (err: any) {
            setErrorMsg(err.message || 'Something went wrong. Please try again.');
            setFormState("error");
        }
    };

    const resetForm = () => {
        setFullName(""); setEmail(""); setPhone(""); setDestination("");
        setHasPassport(false); setFormState("idle"); setErrorMsg("");
    };

    // Loading skeleton while checking auth
    if (isLoggedIn === null) {
        return (
            <div className={styles.formWrapper}>
                <div className={styles.skeleton} />
            </div>
        );
    }

    // Not logged in
    if (!isLoggedIn) {
        return (
            <div className={styles.formWrapper}>
                <div className={styles.authPrompt}>
                    <div className={styles.authIcon}>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                    </div>
                    <h3 className={styles.authTitle}>Sign In to Apply</h3>
                    <p className={styles.authDesc}>
                        Create a free account or sign in to submit your {type === "STUDY" ? "study abroad" : "work abroad"} application. It takes less than a minute.
                    </p>
                    <div className={styles.authActions}>
                        <Link href="/auth/signin" className={styles.signInBtn}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                                <polyline points="10 17 15 12 10 7" />
                                <line x1="15" y1="12" x2="3" y2="12" />
                            </svg>
                            Sign In
                        </Link>
                        <Link href="/auth/register" className={styles.registerBtn}>
                            Create Free Account
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    // Success state
    if (formState === "success") {
        return (
            <div className={styles.formWrapper}>
                <div className={styles.successCard}>
                    <div className={styles.successCircle}>
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                    </div>
                    <h3 className={styles.successTitle}>Application Submitted!</h3>
                    <p className={styles.successDesc}>
                        Your {type === "STUDY" ? "study abroad" : "work abroad"} application has been received. One of our senior consultants will reach out to you within <strong>24 hours</strong>.
                    </p>
                    <div className={styles.successMeta}>
                        <div className={styles.metaItem}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                            </svg>
                            Response within 24 hours
                        </div>
                        <div className={styles.metaItem}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                            </svg>
                            Check your email for confirmation
                        </div>
                    </div>
                    <button onClick={resetForm} className={styles.newAppBtn}>
                        Submit Another Application
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.formWrapper}>
            <div className={styles.formHeader}>
                <span className={styles.formBadge}>
                    {type === "STUDY" ? "📚 Study Abroad" : "💼 Work Abroad"}
                </span>
                <h3 className={styles.formTitle}>Start Your Application</h3>
                <p className={styles.formSubtitle}>Free consultation — no commitment required</p>
            </div>

            {formState === "error" && (
                <div className={styles.errorBanner}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {errorMsg}
                </div>
            )}

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGrid}>
                    {/* Full Name */}
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                            </svg>
                            Full Name
                        </label>
                        <input
                            className={styles.input}
                            type="text"
                            placeholder="e.g. Abebe Kebede"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />
                    </div>

                    {/* Phone */}
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 12 19.79 19.79 0 0 1 1.06 3.41 2 2 0 0 1 3.04 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z" />
                            </svg>
                            Phone Number
                        </label>
                        <input
                            className={styles.input}
                            type="tel"
                            placeholder="+251 9XX XXX XXX"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </div>

                    {/* Email - full width */}
                    <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                        <label className={styles.label}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                            </svg>
                            Email Address
                        </label>
                        <input
                            className={styles.input}
                            type="email"
                            placeholder="your@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    {/* Destination - full width */}
                    <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                        <label className={styles.label}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
                                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                            </svg>
                            Preferred Destination
                        </label>
                        <select
                            className={styles.input}
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            required
                        >
                            <option value="">Select a country...</option>
                            {DESTINATIONS.map((d) => (
                                <option key={d} value={d}>{d}</option>
                            ))}
                        </select>
                    </div>

                    {/* Passport Checkbox - full width */}
                    <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                        <label className={styles.checkboxLabel}>
                            <div className={`${styles.checkbox} ${hasPassport ? styles.checkboxChecked : ''}`}
                                onClick={() => setHasPassport(!hasPassport)}
                            >
                                {hasPassport && (
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                )}
                            </div>
                            <span className={styles.checkboxText}>
                                I currently have a valid passport
                                <span className={styles.checkboxHint}>(helps expedite your application)</span>
                            </span>
                        </label>
                    </div>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className={styles.submitBtn}
                    disabled={formState === "loading"}
                >
                    {formState === "loading" ? (
                        <>
                            <span className={styles.spinner} />
                            Submitting...
                        </>
                    ) : (
                        <>
                            Submit Application
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                            </svg>
                        </>
                    )}
                </button>

                <p className={styles.disclaimer}>
                    🔒 Your information is secure and will never be shared without your consent.
                </p>
            </form>
        </div>
    );
};

export default ApplicationForm;
