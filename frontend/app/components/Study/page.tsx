"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Study.module.css";

const StudyPromotionPage = () => {
    const [promotions, setPromotions] = useState<any[]>([]);

    useEffect(() => {
        const fetchPromos = async () => {
            try {
                const res = await fetch('http://localhost:5000/companies/public/promotions/STUDY');
                const data = await res.json();
                if (Array.isArray(data)) setPromotions(data);
            } catch (err) { }
        };
        fetchPromos();
    }, []);

    return (
        <main className={styles.studyPage}>
            {/* 1. Verified Agencies Promotions */}
            {promotions.length > 0 && (
                <section style={{ padding: '6rem 2rem 2rem', background: '#f8fafc', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '2rem', color: '#0f172a' }}>Top Verified Agencies</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
                        {promotions.map((promo: any) => (
                            <div key={promo.id} style={{ background: 'white', padding: '2rem', borderRadius: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', textAlign: 'left', border: '1px solid #e2e8f0' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div style={{ width: '50px', height: '50px', background: '#0d9488', borderRadius: '12px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
                                        {promo.company.companyName.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{promo.company.companyName}</h3>
                                        <span style={{ fontSize: '0.8rem', color: '#10b981', background: '#ecfdf5', padding: '0.2rem 0.5rem', borderRadius: '8px', fontWeight: 'bold' }}>Verified Partner</span>
                                    </div>
                                </div>
                                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '1rem 0' }}>{promo.title}</h4>
                                <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.6, marginBottom: '1.5rem' }}>{promo.description}</p>
                                <a href="#apply" style={{ display: 'block', textAlign: 'center', background: '#0f172a', color: 'white', padding: '0.8rem', borderRadius: '12px', fontWeight: 700, textDecoration: 'none' }}>Contact Agency</a>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* 2. Hero Promotion Section */}
            <section className={styles.heroWrapper} style={{ marginTop: promotions.length > 0 ? '0' : '5rem' }}>
                <div className={styles.heroBg}>
                    <Image
                        src="/images/study_abroad.png"
                        alt="Global Study Opportunities"
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                    />
                </div>

                <div className={styles.heroContent}>
                    <div className={styles.companyBadge}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                        GlobalGate Consultancy • Top Rated
                    </div>
                    <h1>Unlock Your Future with Global Education.</h1>
                    <p>
                        We provide end-to-end guidance for Ethiopian students aspiring to study in USA, Canada, Europe, and Australia. From university selection to visa approval, we are with you every step of the way.
                    </p>
                    <div className={styles.ctaBox}>
                        <Link href="#apply" className={styles.primaryBtn}>Book Free Consultation</Link>
                        <Link href="#services" className={styles.secondaryBtn}>Explore Services</Link>
                    </div>
                </div>
            </section>

            {/* 2. Success Stats */}
            <section className={styles.statsContainer}>
                <div className={styles.statCard}>
                    <h3>95%</h3>
                    <p>Visa Success Rate</p>
                </div>
                <div className={styles.statCard}>
                    <h3>500+</h3>
                    <p>University Partners</p>
                </div>
                <div className={styles.statCard}>
                    <h3>12+</h3>
                    <p>Countries Covered</p>
                </div>
                <div className={styles.statCard}>
                    <h3>2k+</h3>
                    <p>Students Placed</p>
                </div>
            </section>

            {/* 3. Core Services */}
            <section id="services" className={styles.sectionWrapper}>
                <div className={styles.sectionHeader}>
                    <h2>Comprehensive Study Abroad Help</h2>
                    <p>Our expert consultants provide personalized support to ensure your international education journey is seamless and successful.</p>
                </div>

                <div className={styles.servicesGrid}>
                    <div className={styles.serviceCard}>
                        <div className={styles.serviceIcon}>
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                        </div>
                        <h4>University Selection</h4>
                        <p>We help you find the perfect university and program based on your academic background, career goals, and budget.</p>
                    </div>

                    <div className={styles.serviceCard}>
                        <div className={styles.serviceIcon}>
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                        </div>
                        <h4>Visa Processing</h4>
                        <p>Navigating visa requirements is complex. Our team handles the entire documentation and interview preparation process.</p>
                    </div>

                    <div className={styles.serviceCard}>
                        <div className={styles.serviceIcon}>
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                        </div>
                        <h4>Pre-Departure Prep</h4>
                        <p>From finding accommodation to airport pickup and cultural orientation, we prepare you for life in a new country.</p>
                    </div>
                </div>
            </section>

            {/* 4. Destinations Carousel/Gallery */}
            <section className={styles.gallerySection}>
                <div className={styles.sectionHeader}>
                    <h2 style={{ color: 'white' }}>Top Study Destinations</h2>
                    <p style={{ color: '#94a3b8' }}>Explore world-class education systems in these popular student hubs.</p>
                </div>
                <div className={styles.galleryGrid}>
                    <div className={`${styles.galleryItem} ${styles.galleryItem1}`}>
                        <Image src="/images/hero_main.png" alt="Destination 1" fill style={{ objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', zIndex: 5 }}>
                            <h3 style={{ fontSize: '2rem', fontWeight: 900 }}>USA & Canada</h3>
                        </div>
                    </div>
                    <div className={styles.galleryItem}>
                        <Image src="/images/work_abroad.png" alt="Destination 2" fill style={{ objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', zIndex: 5 }}>
                            <h4 style={{ fontWeight: 800 }}>United Kingdom</h4>
                        </div>
                    </div>
                    <div className={styles.galleryItem}>
                        <Image src="/images/study_abroad.png" alt="Destination 3" fill style={{ objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', zIndex: 5 }}>
                            <h4 style={{ fontWeight: 800 }}>Australia</h4>
                        </div>
                    </div>
                    <div className={styles.galleryItem}>
                        <Image src="/images/visa_services.png" alt="Destination 4" fill style={{ objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', zIndex: 5 }}>
                            <h4 style={{ fontWeight: 800 }}>Europe</h4>
                        </div>
                    </div>
                    <div className={styles.galleryItem}>
                        <div style={{ background: '#0d9488', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
                            <p style={{ fontWeight: 800, fontSize: '1.2rem' }}>Learn More About Scholarships</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Booking Form */}
            <section id="apply" className={styles.contactSection}>
                <div className={styles.contactContainer}>
                    <div className={styles.contactInfo}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '1.5rem' }}>Ready to Start Your Journey?</h2>
                        <p style={{ fontSize: '1.1rem', marginBottom: '3rem', opacity: 0.9 }}>Fill out this form and one of our senior education consultants will reach out to you within 24 hours.</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.2)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                </div>
                                <span>+251 911 000 111</span>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.2)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                                </div>
                                <span>contact@globalgate.com</span>
                            </div>
                        </div>
                    </div>

                    <form className={styles.contactForm} onSubmit={(e) => e.preventDefault()}>
                        <div className={styles.formGrid}>
                            <div className={styles.inputGroup}>
                                <label>Full Name</label>
                                <input type="text" placeholder="Abebe Balcha" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Preferred Destination</label>
                                <select>
                                    <option>Select Country</option>
                                    <option>Canada</option>
                                    <option>USA</option>
                                    <option>United Kingdom</option>
                                    <option>Australia</option>
                                    <option>Germany</option>
                                </select>
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Phone Number</label>
                                <input type="tel" placeholder="+251 ..." />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Education Level</label>
                                <select>
                                    <option>Bachelors</option>
                                    <option>Masters / PhD</option>
                                    <option>Diploma</option>
                                </select>
                            </div>
                            <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                                <label>How can we help you?</label>
                                <textarea rows={4} placeholder="Tell us about your study goals..."></textarea>
                            </div>
                            <button type="submit" className={styles.submitBtn}>Submit Free Inquiry</button>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
};

export default StudyPromotionPage;