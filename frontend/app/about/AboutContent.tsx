"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./About.module.css";

const AboutContent = () => {
    return (
        <main className={styles.aboutPage}>
            {/* 1. Hero Section */}
            <section className={styles.aboutHero}>
                <div className={styles.heroContent}>
                    <h1>We're the bridge to your <span className={styles.highlight}>global future</span>.</h1>
                    <p>
                        Fen Delala is Ethiopia's premier platform for connecting ambitious students and professionals with life-changing opportunities abroad.
                    </p>
                </div>
            </section>

            {/* 2. Mission Section */}
            <section className={styles.missionGrid}>
                <div className={styles.missionImage}>
                    <Image
                        src="/images/hero_main.png"
                        alt="Global Opportunities"
                        fill
                        style={{ objectFit: 'cover' }}
                    />
                </div>
                <div className={styles.missionContent}>
                    <h2>Our Mission</h2>
                    <p>
                        Our mission is simple yet powerful: to eliminate the barriers between Ethiopian talent and the global market. We envision a future where every motivated individual has access to transparent, verified, and high-quality international education and employment.
                    </p>
                    <p>
                        By partnering with only the most reputable consultants and agencies, we ensure that your journey is not just successful, but safe and legally secure.
                    </p>
                </div>
            </section>

            {/* 3. Core Values */}
            <section className={styles.valuesWrapper}>
                <div className={styles.valuesHeader}>
                    <h2>Why Trust Fen Delala?</h2>
                </div>
                <div className={styles.valuesGrid}>
                    <div className={styles.valueCard}>
                        <div className={styles.valueIcon}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                        </div>
                        <h4>Absolute Trust</h4>
                        <p>We verify every single consultant on our platform through a rigorous 5-step background check.</p>
                    </div>
                    <div className={styles.valueCard}>
                        <div className={styles.valueIcon}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10" /><path d="M16 12l-4 4-4-4" /></svg>
                        </div>
                        <h4>Transparency</h4>
                        <p>No hidden fees, no unauthorized agents. We provide full clarity on costs and processes.</p>
                    </div>
                    <div className={styles.valueCard}>
                        <div className={styles.valueIcon}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                        </div>
                        <h4>Community First</h4>
                        <p>Our goal is the growth of the Ethiopian workforce and academic community on a global scale.</p>
                    </div>
                    <div className={styles.valueCard}>
                        <div className={styles.valueIcon}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z" /></svg>
                        </div>
                        <h4>Excellence</h4>
                        <p>We aim for the highest standards in consultancy, results, and user support.</p>
                    </div>
                </div>
            </section>

            {/* 4. Team Section */}
            <section className={styles.teamSection}>
                <div className={styles.teamHeader}>
                    <h2>The Minds Behind the Platform</h2>
                </div>
                <div className={styles.teamGrid}>
                    <div className={styles.teamCard}>
                        <div className={styles.teamImage}>
                            <Image src="/images/verified_badge.png" alt="Founder" fill style={{ objectFit: 'cover' }} />
                        </div>
                        <h4>Elias Tadesse</h4>
                        <span>Founder & CEO</span>
                    </div>
                    <div className={styles.teamCard}>
                        <div className={styles.teamImage}>
                            <Image src="/images/visa_services.png" alt="Legal" fill style={{ objectFit: 'cover' }} />
                        </div>
                        <h4>Selamawit Kebede</h4>
                        <span>Head of Operations</span>
                    </div>
                    <div className={styles.teamCard}>
                        <div className={styles.teamImage}>
                            <Image src="/images/register_vibe.png" alt="Tech" fill style={{ objectFit: 'cover' }} />
                        </div>
                        <h4>Dawit Alemu</h4>
                        <span>Chief Technical Officer</span>
                    </div>
                </div>
            </section>

            {/* 5. Final CTA */}
            <section className={styles.ctaWrapper}>
                <div className={styles.ctaInner}>
                    <h2>Join thousands of successful candidates.</h2>
                    <Link href="/register" className={styles.joinBtn}>Create Free Account</Link>
                </div>
            </section>
        </main>
    );
};

export default AboutContent;
