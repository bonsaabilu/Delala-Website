"use client";

import React from "react";
import Image from "next/image";
import styles from "./Testimonials.module.css";

const Testimonials = () => {
    const scrollRef = React.useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = React.useState(false);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth, scrollWidth } = scrollRef.current;
            const scrollAmount = clientWidth * 0.8;

            let newScrollPosition = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;

            // Handle looping for auto-scroll
            if (direction === 'right' && scrollLeft + clientWidth >= scrollWidth - 10) {
                newScrollPosition = 0;
            } else if (direction === 'left' && scrollLeft <= 0) {
                newScrollPosition = scrollWidth - clientWidth;
            }

            scrollRef.current.scrollTo({
                left: newScrollPosition,
                behavior: 'smooth'
            });
        }
    };

    // Auto-scroll effect
    React.useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            scroll('right');
        }, 5000); // Scroll every 5 seconds

        return () => clearInterval(interval);
    }, [isPaused]);

    const testimonials = [
        // ... (data)
        {
            id: 1,
            name: "Hanna Tesfaye",
            role: "MSc Student, University of Toronto",
            quote: "GlobalGate (verified by Bonsa Delala) changed my life. They handled my entire graduate application and study visa in record time. I'm now pursuing my dream in Canada!",
            location: "Canada",
            avatar: "/images/study_abroad.png"
        },
        {
            id: 2,
            name: "Yonas Abebe",
            role: "Software Engineer, Berlin",
            quote: "I was skeptical about overseas work agencies because of scams. But seeing NexEthio verified on Bonsa Delala gave me peace of mind. Now I'm working at a top tech firm in Germany.",
            location: "Germany",
            avatar: "/images/work_abroad.png"
        },
        {
            id: 3,
            name: "Selamawit Girma",
            role: "Nursing Professional, Dubai",
            quote: "The transparency Bonsa Delala provides is exactly what Ethiopia needs. No hidden fees, just professional guidance. I'm so grateful for their service and the amazing agency they matched me with.",
            location: "UAE",
            avatar: "/images/visa_services.png"
        },
        {
            id: 4,
            name: "Biniam Haile",
            role: "Undergraduate Student, Melbourne",
            quote: "From choosing the right course to finding pre-departure orientation, every step was seamless. The verified consultant was incredibly knowledgeable and support was fast.",
            location: "Australia",
            avatar: "/images/study_abroad.png"
        }
    ];

    return (
        <section className={styles.testimonialsSection}>
            <div className={styles.sectionHeader}>
                <h2>Real Stories of <span style={{ color: '#0d9488' }}>Transformation</span></h2>
                <div className={styles.headerRight}>
                    <p>
                        Thousands of Ethiopians have safely achieved their study and career goals abroad.
                    </p>
                </div>
            </div>

            <div className={styles.gridWrapper}>
                <button onClick={() => scroll('left')} className={`${styles.scrollBtn} ${styles.leftBtn}`} aria-label="Scroll Left">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6" /></svg>
                </button>

                <div
                    className={styles.testimonialGrid}
                    ref={scrollRef}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {testimonials.map((t) => (
                        <div key={t.id} className={styles.testimonialCard}>
                            {/* Quote SVG */}
                            <div className={styles.quoteIcon}>
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14.017 21L14.017 18C14.017 15.2386 16.2556 13 19.017 13H21V5H13V13H16.017C16.017 14.1046 15.1215 15 14.017 15V21H14.017ZM3.017 21L3.017 18C3.017 15.2386 5.25558 13 8.017 13H10V5H2V13H5.01699C5.01699 14.1046 4.12146 15 3.0171 15V21H3.017Z" />
                                </svg>
                            </div>

                            <div className={styles.cardBody}>
                                <p>"{t.quote}"</p>
                            </div>

                            <div className={styles.cardFooter}>
                                <div className={styles.avatar}>
                                    <Image
                                        src={t.avatar}
                                        alt={t.name}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                                <div className={styles.userInfo}>
                                    <h4>{t.name}</h4>
                                    <span>{t.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <button onClick={() => scroll('right')} className={`${styles.scrollBtn} ${styles.rightBtn}`} aria-label="Scroll Right">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
            </div>
        </section>
    );
};

export default Testimonials;
