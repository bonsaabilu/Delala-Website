"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import styles from "./Dashboard.module.css";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const pathname = usePathname();
    const [userRole, setUserRole] = useState<string | null>(null);

    useEffect(() => {
        const token = localStorage.getItem("access_token");
        const role = localStorage.getItem("user_role");

        // No token → go to sign-in
        if (!token) {
            router.push("/signin");
            return;
        }

        // Role missing/null → go to sign-in (prevents the bounce loop)
        if (!role) {
            router.push("/signin");
            return;
        }

        setUserRole(role);

        // Sub-route role protection (only runs when role is known)
        if (pathname.includes("/user") && role !== "USER") {
            router.push("/dashboard/company");
        } else if (pathname.includes("/company") && role !== "COMPANY") {
            router.push("/dashboard/user");
        } else if (pathname.includes("/admin") && role !== "ADMIN") {
            router.push(role === "COMPANY" ? "/dashboard/company" : "/dashboard/user");
        }
    }, [pathname]); // router is stable — omit to avoid extra re-runs

    const handleLogout = () => {
        localStorage.clear();
        router.push("/signin");
    };

    // Show a centered spinner while auth check runs — avoids white blink
    if (!userRole) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f8fafc'
            }}>
                <div style={{
                    width: '44px',
                    height: '44px',
                    border: '4px solid #e2e8f0',
                    borderTopColor: '#0d9488',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite'
                }} />
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    return (
        <div className={styles.dashboardContainer}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.logoArea}>
                    <Link href="/">
                        <Image src="/images/logo.png" alt="Logo" width={100} height={30} />
                    </Link>
                </div>

                <nav className={styles.navLinks}>
                    <Link href={userRole === 'COMPANY' ? "/dashboard/company" : "/dashboard/user"}
                        className={`${styles.navItem} ${pathname.endsWith('dashboard/user') || pathname.endsWith('dashboard/company') ? styles.navItemActive : ''}`}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
                        <span>Overview</span>
                    </Link>

                    {userRole === 'USER' && (
                        <>
                            <Link href="/dashboard/user/applications" className={styles.navItem}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                                <span>My Applications</span>
                            </Link>
                            <Link href="/dashboard/user/profile" className={styles.navItem}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                <span>Profile</span>
                            </Link>
                        </>
                    )}

                    {userRole === 'COMPANY' && (
                        <>
                            <Link href="/dashboard/company/candidates" className={styles.navItem}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                                <span>Candidates</span>
                            </Link>
                            <Link href="/dashboard/company/post" className={styles.navItem}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                                <span>Post Opportunity</span>
                            </Link>
                            <Link href="/dashboard/company/promotions" className={styles.navItem}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
                                <span>Promotions</span>
                            </Link>
                        </>
                    )}
                </nav>

                <button onClick={handleLogout} className={styles.logoutBtn}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                    <span>Logout</span>
                </button>
            </aside>

            {/* Content */}
            <main className={styles.mainArea}>
                <header className={styles.topBar}>
                    <h1>{userRole === 'COMPANY' ? 'Consultancy Dashboard' : 'Candidate Dashboard'}</h1>
                    <div className={styles.userInfo}>
                        <div className={styles.userAvatar}>
                            {userRole === 'COMPANY' ? 'C' : 'U'}
                        </div>
                    </div>
                </header>

                {children}
            </main>
        </div>
    );
};

export default DashboardLayout;
