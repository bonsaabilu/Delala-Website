"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Work.module.css";

const WorkPromotionPage = () => {
    const [promotions, setPromotions] = useState<any[]>([]);

    useEffect(() => {
        const fetchPromos = async () => {
            try {
                const res = await fetch('http://localhost:5000/companies/public/promotions/WORK');
                const data = await res.json();
                if (Array.isArray(data)) setPromotions(data);
            } catch (err) { }
        };
        fetchPromos();
    }, []);

    return (
        <main className={styles.workPage}>
            {/* 1. Hero Section */}
            <section className={styles.heroWrapper} style={{ marginTop: promotions.length > 0 ? '0' : '5rem' }}>
                <div className={styles.heroBg}>
                    <Image
                        src="/images/work_abroad.png"
                        alt="International Work Opportunities"
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                    />
                </div>

                <div className={styles.heroContent}>
                    <div className={styles.verifiedBadge}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                        100% Verified Work Abroad Consultants
                    </div>
                    <h1>Launch Your International Career Today.</h1>
                    <p>
                        We connect you with officially licensed and verified labor export agencies. No more scams—only legal, safe, and professional work opportunities abroad.
                    </p>
                    <div className={styles.ctaBox}>
                        <Link href="#consultants" className={styles.primaryBtn}>Find a Consultant</Link>
                        <Link href="#verify" className={styles.secondaryBtn}>How we Verify</Link>
                    </div>
                </div>
            </section>

            {/* 2. Trust Stats */}
            <section className={styles.statsContainer}>
                <div className={styles.statCard}>
                    <h3>50+</h3>
                    <p>Verified Agencies</p>
                </div>
                <div className={styles.statCard}>
                    <h3>15k+</h3>
                    <p>Successful Placements</p>
                </div>
                <div className={styles.statCard}>
                    <h3>100%</h3>
                    <p>Legal & Transparent</p>
                </div>
                <div className={styles.statCard}>
                    <h3>24/7</h3>
                    <p>Support System</p>
                </div>
            </section>

            {/* 3. Verified Consultants Grid */}
            <section id="consultants" className={styles.sectionWrapper}>
                <div className={styles.sectionHeader}>
                    <h2>Meet Our Top Verified Consultants</h2>
                    <p>These professionals have undergone rigorous background checks and are licensed by the Ministry of Labor to facilitate international work placements.</p>
                </div>

                <div className={styles.consultantGrid}>
                    {promotions.map((promo: any) => (
                        <div key={promo.id} className={styles.consultantCard}>
                            <div className={styles.imageWrapper} style={{ minHeight: '150px', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <div className={styles.verifiedTrophy}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" /></svg>
                                    VERIFIED AGENCY
                                </div>
                                <h2 style={{ color: '#64748b' }}>{promo.company.companyName}</h2>
                            </div>
                            <div className={styles.consultantInfo}>
                                <span className={styles.specialty}>{promo.title}</span>
                                <h4>{promo.company.companyName}</h4>
                                <p>{promo.description}</p>

                                <div className={styles.trustBadges}>
                                    <div className={styles.badge}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                                        ID Verified
                                    </div>
                                    <div className={styles.badge}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                                        License Valid
                                    </div>
                                </div>

                                <button className={styles.viewProfileBtn}>Contact Agency</button>
                            </div>
                        </div>
                    ))}
                    {promotions.length === 0 && <p style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: '#64748b' }}>No verified work abroad promotions available yet.</p>}
                </div>
            </section>

            {/* 4. Why Verification Matters */}
            <section id="verify" className={styles.whySection}>
                <div className={styles.whyGrid}>
                    <div className={styles.whyContent}>
                        <h2 style={{ fontSize: '3rem', fontWeight: 950, color: '#0f172a', marginBottom: '2rem' }}>
                            Your Safety is Our <span style={{ color: '#0ea5e9' }}>Priority</span>.
                        </h2>
                        <p style={{ fontSize: '1.2rem', color: '#64748b', lineHeight: '1.6', marginBottom: '3rem' }}>
                            In an industry often marred by unauthorized agents, Fen Delala stands as a beacon of trust. Every consultant on our platform passes through a 5-step verification protocol.
                        </p>

                        <div className={styles.featureList}>
                            <div className={styles.featureItem}>
                                <div className={styles.featherIcon}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                                </div>
                                <div>
                                    <h5>Ministry License Check</h5>
                                    <p>We verify the physical and digital authenticity of their business license with the Ethiopian Ministry of Labor.</p>
                                </div>
                            </div>
                            <div className={styles.featureItem}>
                                <div className={styles.featherIcon}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                                </div>
                                <div>
                                    <h5>Success Track Record</h5>
                                    <p>We interview former candidates to ensure the agency delivers on its promises and treats workers fairly.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{ position: 'relative', height: '500px', borderRadius: '30px', overflow: 'hidden' }}>
                        <Image src="/images/verified_badge.png" alt="Verification Process" fill style={{ objectFit: 'cover' }} />
                    </div>
                </div>
            </section>

            {/* 5. Booking / Consultation Section */}
            <section className={styles.sectionWrapper}>
                <div className={styles.bookingContainer}>
                    <div className={styles.bookingInfo}>
                        <h2>Ready to secure your global career?</h2>
                        <p>Fill out the form to get matched with a consultant who specializes in your industry and target country.</p>

                        <ul style={{ listStyle: 'none', padding: 0, marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {['Industry Analysis', 'Visa Requirements Guide', 'Cost & Timeline Breakdown'].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 600 }}>
                                    <div style={{ background: '#0ea5e9', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><polyline points="20 6 9 17 4 12" /></svg>
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.formWrapper}>
                        <form className={styles.formGrid} onSubmit={(e) => e.preventDefault()}>
                            <div className={styles.inputField}>
                                <label>Full Name</label>
                                <input type="text" placeholder="Your Name" />
                            </div>
                            <div className={styles.inputField}>
                                <label>Current Industry</label>
                                <select>
                                    <option>Healthcare</option>
                                    <option>Engineering</option>
                                    <option>Hospitality</option>
                                    <option>Construction</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div className={styles.inputField}>
                                <label>Target Region</label>
                                <select>
                                    <option>Middle East</option>
                                    <option>Europe</option>
                                    <option>North America</option>
                                    <option>Asia Pacific</option>
                                </select>
                            </div>
                            <div className={styles.inputField}>
                                <label>Phone Number</label>
                                <input type="tel" placeholder="+251 ..." />
                            </div>
                            <div className={`${styles.inputField} ${styles.fullSpan}`}>
                                <label>Your Inquiry</label>
                                <textarea rows={3} placeholder="Tell us about your background..."></textarea>
                            </div>
                            <button type="submit" className={styles.submitBtn}>Match with Expert</button>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default WorkPromotionPage;