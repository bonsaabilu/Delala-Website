"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userRole, setUserRole] = useState<string | null>(null);
    const pathname = usePathname();

    useEffect(() => {
        const token = localStorage.getItem("access_token");
        const role = localStorage.getItem("user_role");
        setIsLoggedIn(!!token);
        setUserRole(role);

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        if (!isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    };

    return (
        <>
            <nav className={`${styles.navbarContainer} ${isScrolled ? styles.scrolled : ""}`}>
                <div className={styles.navbarInner}>
                    {/* Logo Section */}
                    <Link href="/" className={styles.logo}>
                        <div className={styles.logoImage}>
                            <Image
                                src="/images/Logo.png"
                                alt="Bonsa Delala Logo"
                                width={120}
                                height={40}
                                priority
                                className={styles.mainLogo}
                            />
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className={styles.navLinks}>
                        <Link
                            href="/"
                            className={pathname === "/" ? styles.active : ""}
                        >
                            Home
                        </Link>
                        <Link
                            href="/study-abroad"
                            className={pathname === "/study-abroad" ? styles.active : ""}
                        >
                            Study Abroad
                        </Link>
                        <Link
                            href="/work-abroad"
                            className={pathname === "/work-abroad" ? styles.active : ""}
                        >
                            Work Abroad
                        </Link>
                        <Link
                            href="/about"
                            className={pathname === "/about" ? styles.active : ""}
                        >
                            About Us
                        </Link>
                        <Link
                            href="/contact"
                            className={pathname === "/contact" ? styles.active : ""}
                        >
                            Contact Us
                        </Link>
                        {isLoggedIn && (
                            <Link
                                href={userRole === 'COMPANY' ? "/dashboard/company" : "/dashboard/user"}
                                className={pathname.startsWith("/dashboard") ? styles.active : ""}
                            >
                                Dashboard
                            </Link>
                        )}
                    </div>

                    {/* Auth Buttons */}
                    <div className={styles.authButtons}>
                        {!isLoggedIn ? (
                            <>
                                <Link href="/signin">
                                    <button className={styles.loginBtn}>Sign In</button>
                                </Link>
                                <Link href="/register">
                                    <button className={styles.signUpBtn}>Get Started</button>
                                </Link>
                            </>
                        ) : (
                            <Link href="/dashboard/user/profile">
                                <div style={{
                                    width: '38px',
                                    height: '38px',
                                    borderRadius: '50%',
                                    background: '#0d9488',
                                    color: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold',
                                    cursor: 'pointer'
                                }}>
                                    {userRole === 'COMPANY' ? 'C' : 'U'}
                                </div>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button className={styles.mobileMenuBtn} onClick={toggleMobileMenu}>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            {isMobileMenuOpen ? (
                                <>
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </>
                            ) : (
                                <>
                                    <line x1="4" y1="12" x2="20" y2="12" />
                                    <line x1="4" y1="6" x2="20" y2="6" />
                                    <line x1="4" y1="18" x2="20" y2="18" />
                                </>
                            )}
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Mobile Sidebar */}
            <div className={`${styles.mobileMenuOverlay} ${isMobileMenuOpen ? styles.active : ""}`} onClick={toggleMobileMenu}>
                <div className={styles.mobileSidebar} onClick={(e) => e.stopPropagation()}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <Image src="/images/logo.png" alt="Bonsa Delala" width={100} height={35} />
                        <button onClick={toggleMobileMenu} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                        </button>
                    </div>

                    <Link
                        href="/"
                        className={`${styles.mobileLink} ${pathname === "/" ? styles.active : ""}`}
                        onClick={toggleMobileMenu}
                    >
                        Home
                    </Link>
                    <Link
                        href="/study-abroad"
                        className={`${styles.mobileLink} ${pathname === "/study-abroad" ? styles.active : ""}`}
                        onClick={toggleMobileMenu}
                    >
                        Study Abroad
                    </Link>
                    <Link
                        href="/work-abroad"
                        className={`${styles.mobileLink} ${pathname === "/work-abroad" ? styles.active : ""}`}
                        onClick={toggleMobileMenu}
                    >
                        Work Abroad
                    </Link>
                    <Link
                        href="/about"
                        className={`${styles.mobileLink} ${pathname === "/about" ? styles.active : ""}`}
                        onClick={toggleMobileMenu}
                    >
                        About Us
                    </Link>
                    <Link
                        href="/contact"
                        className={`${styles.mobileLink} ${pathname === "/contact" ? styles.active : ""}`}
                        onClick={toggleMobileMenu}
                    >
                        Contact
                    </Link>
                    {isLoggedIn && (
                        <Link
                            href={userRole === 'COMPANY' ? "/dashboard/company" : "/dashboard/user"}
                            className={`${styles.mobileLink} ${pathname.startsWith("/dashboard") ? styles.active : ""}`}
                            onClick={toggleMobileMenu}
                        >
                            Dashboard
                        </Link>
                    )}

                    <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {!isLoggedIn ? (
                            <>
                                <Link href="/signin" onClick={toggleMobileMenu} className={styles.loginBtn} style={{ textAlign: 'center' }}>Sign In</Link>
                                <Link href="/register" onClick={toggleMobileMenu} className={styles.signUpBtn} style={{ textAlign: 'center' }}>Get Started</Link>
                            </>
                        ) : (
                            <button onClick={() => { localStorage.clear(); window.location.href = "/signin"; }} className={styles.loginBtn} style={{ width: '100%', color: '#ef4444' }}>Logout</button>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;