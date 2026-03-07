"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

const Hero = () => {
    const consultants = [
        { name: "NexEthio Consulting", id: 1 },
        { name: "EthioTech Advisory", id: 2 },
        { name: "SmartEdge Consulting", id: 3 },
        { name: "Digital Abyssinia", id: 4 },
        { name: "FutureBridge Consulting", id: 5 },
        { name: "Innovate Ethiopia", id: 6 },
        { name: "EthioNext Consulting", id: 7 },
        { name: "TechVision Advisory", id: 8 },
        { name: "AlphaEthio Consulting", id: 9 },
        { name: "Skyline Strategy", id: 10 }
    ];

    return (
        <main className={styles.heroContainer}>
            {/* 1. Background Animation Blobs */}
            <div className={styles.bgAnimation}>
                <div className={`${styles.blob} ${styles.blob1}`} />
                <div className={`${styles.blob} ${styles.blob2}`} />
            </div>

            {/* 2. Main Sequence Hero Section */}
            <div className={styles.heroSection}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>
                        Connecting You to <span>Verified</span> Ethiopian Experts
                    </h1>
                    <p className={styles.heroDescription}>
                        Fenet Delala streamlines your international journey by linking you directly with the most trusted, multi-sector consultancy firms in Ethiopia.
                    </p>
                    <button className={styles.ctaBtn}>Start Your Journey</button>
                </div>

                <div className={styles.visualHub}>
                    {/* SVG Connector Hub - Growing from center */}
                    <svg className={styles.svgHub} viewBox="0 0 500 500">
                        <line className={`${styles.connectorLine} ${styles.line1}`} x1="250" y1="250" x2="100" y2="50" />
                        <line className={`${styles.connectorLine} ${styles.line2}`} x1="250" y1="250" x2="400" y2="80" />
                        <line className={`${styles.connectorLine} ${styles.line3}`} x1="250" y1="250" x2="480" y2="250" />
                        <line className={`${styles.connectorLine} ${styles.line4}`} x1="250" y1="250" x2="420" y2="420" />
                        <line className={`${styles.connectorLine} ${styles.line5}`} x1="250" y1="250" x2="150" y2="460" />
                        <line className={`${styles.connectorLine} ${styles.line6}`} x1="250" y1="250" x2="50" y2="380" />
                        <line className={`${styles.connectorLine} ${styles.line7}`} x1="250" y1="250" x2="10" y2="250" />
                        <line className={`${styles.connectorLine} ${styles.line8}`} x1="250" y1="250" x2="70" y2="120" />
                        <line className={`${styles.connectorLine} ${styles.line9}`} x1="250" y1="250" x2="300" y2="20" />
                        <line className={`${styles.connectorLine} ${styles.line10}`} x1="250" y1="250" x2="350" y2="480" />
                    </svg>

                    {/* Central Image Hub - The Starting Point */}
                    <div className={styles.centralHub}>
                        <div className={styles.hubDecor} />
                        <div className={styles.hubCircle}>
                            <Image
                                src="/images/hero_main.png"
                                alt="Fenet Hub"
                                width={500}
                                height={500}
                                priority
                                className={styles.hubImg}
                            />
                        </div>
                    </div>

                    {/* Sequential Company Nodes - Popping out after lines draw */}
                    {consultants.map((company, index) => (
                        <div key={company.id} className={`${styles.companyNode} ${styles['node' + (index + 1)]} ${styles.floatingNode}`}>
                            <div className={styles.nodeDot}></div>
                            <span className={styles.nodeName}>{company.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. Three-Three Feature/Agency Grid Below */}
            <section className={styles.gridSection}>
                <div className={styles.sectionInner}>
                    <h2 className={styles.sectionTitle}>Elite Platform Features</h2>

                    <div className={styles.cardGrid}>
                        {/* 3x3 Card Set */}
                        <article className={styles.contentCard}>
                            <div className={styles.cardImgWrapper}>
                                <Image src="/images/work_abroad.png" alt="Work" width={500} height={300} className={styles.cardImg} />
                            </div>
                            <div className={styles.cardBody}>
                                <h3>Work Placement</h3>
                                <p>Securing legal work permits and high-quality job offers in multiple international regions through verified agencies.</p>
                            </div>
                        </article>

                        <article className={styles.contentCard}>
                            <div className={styles.cardImgWrapper}>
                                <Image src="/images/study_abroad.png" alt="Study" width={500} height={300} className={styles.cardImg} />
                            </div>
                            <div className={styles.cardBody}>
                                <h3>Educational Admissions</h3>
                                <p>Bridging the gap between Ethiopian students and top-tier global universities and scholarship funds.</p>
                            </div>
                        </article>

                        <article className={styles.contentCard}>
                            <div className={styles.cardImgWrapper}>
                                <Image src="/images/visa_services.png" alt="Visa" width={500} height={300} className={styles.cardImg} />
                            </div>
                            <div className={styles.cardBody}>
                                <h3>Visa Strategy</h3>
                                <p>Expert processing for business, education, and employment visas with a high success rate through legal channels.</p>
                            </div>
                        </article>

                        {/* Row 2 of 3x3 */}
                        <article className={styles.contentCard}>
                            <div className={styles.cardImgWrapper}>
                                <Image src="/images/work_abroad.png" alt="Career" width={500} height={300} className={styles.cardImg} />
                            </div>
                            <div className={styles.cardBody}>
                                <h3>Career Counseling</h3>
                                <p>Guidance on international job markets and skill alignment with global demand sectors.</p>
                            </div>
                        </article>

                        <article className={styles.contentCard}>
                            <div className={styles.cardImgWrapper}>
                                <Image src="/images/study_abroad.png" alt="Consultants" width={500} height={300} className={styles.cardImg} />
                            </div>
                            <div className={styles.cardBody}>
                                <h3>Verified Consultants</h3>
                                <p>Every consultancy on Fenet Delala passes a rigorous 48-hour legal documentation audit.</p>
                            </div>
                        </article>

                        <article className={styles.contentCard}>
                            <div className={styles.cardImgWrapper}>
                                <Image src="/images/visa_services.png" alt="Safety" width={500} height={300} className={styles.cardImg} />
                            </div>
                            <div className={styles.cardBody}>
                                <h3>Fraud Protection</h3>
                                <p>Our platform acts as a secure intermediary to eliminate scams in the overseas recruitment industry.</p>
                            </div>
                        </article>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Hero;