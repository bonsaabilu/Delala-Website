"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

const Footer = () => {
    return (
        <footer className={styles.footerContainer}>
            <div className={styles.footerInner}>
                {/* 1. Brand Column */}
                <div className={styles.brandCol}>
                    <Image
                        src="/images/Logo.png"
                        alt="bonsa Delala Logo"
                        width={150}
                        height={50}
                        className={styles.footerLogo}
                    />
                    <p className={styles.brandDesc}>
                        Connecting Ethiopia to the world. We are the trusted bridge for verified international study and professional work opportunities.
                    </p>
                    <div className={styles.socialRow}>
                        <Link href="#" className={styles.socialIcon} aria-label="Facebook">
                            {/* Facebook Icon */}
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                        </Link>
                        <Link href="#" className={styles.socialIcon} aria-label="LinkedIn">
                            {/* LinkedIn Icon */}
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                        </Link>
                        <Link href="#" className={styles.socialIcon} aria-label="Telegram">
                            {/* Simple Telegram (Paper Plane) Icon */}
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
                        </Link>
                    </div>
                </div>

                {/* 2. Platform Links */}
                <nav className={styles.linkCol}>
                    <h4>Quick Links</h4>
                    <ul className={styles.linkList}>
                        <li><Link href="/study-abroad">Study Abroad</Link></li>
                        <li><Link href="/work-abroad">Work Abroad</Link></li>
                        <li><Link href="/companies">Verified Agencies</Link></li>
                        <li><Link href="/about">About Us</Link></li>
                        <li><Link href="/contact">Contact Support</Link></li>
                    </ul>
                </nav>

                {/* 3. Support Links */}
                <nav className={styles.linkCol}>
                    <h4>Support</h4>
                    <ul className={styles.linkList}>
                        <li><Link href="/privacy">Privacy Policy</Link></li>
                        <li><Link href="/terms">Terms of Service</Link></li>
                        <li><Link href="/safety">Safety Center</Link></li>
                        <li><Link href="/faq">Help Center (FAQ)</Link></li>
                        <li><Link href="/partner">Partner with Us</Link></li>
                    </ul>
                </nav>

                {/* 4. Contact Details */}
                <div className={styles.linkCol}>
                    <h4>Get in Touch</h4>
                    <div className={styles.contactInfo}>
                        <div className={styles.contactItem}>
                            <div className={styles.contactIcon}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                            </div>
                            <span className={styles.contactText}>
                                <b>Location</b>
                                Bole, Addis Ababa, Ethiopia
                            </span>
                        </div>
                        <div className={styles.contactItem}>
                            <div className={styles.contactIcon}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                            </div>
                            <span className={styles.contactText}>
                                <b>Email</b>
                                info@bonsadelala.com
                            </span>
                        </div>
                        <div className={styles.contactItem}>
                            <div className={styles.contactIcon}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                            </div>
                            <span className={styles.contactText}>
                                <b>Phone</b>
                                +251 911 000 000
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Copyright Bar */}
            <div className={styles.footerBottom}>
                <p>&copy; {new Date().getFullYear()} Fenet Delala Platform. All rights reserved.</p>
                <div className={styles.bottomLinks}>
                    <Link href="/privacy">Privacy</Link>
                    <Link href="/terms">Terms</Link>
                    <Link href="/map">Site Map</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;