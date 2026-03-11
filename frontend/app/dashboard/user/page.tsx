"use client";

import React from "react";
import styles from "../Dashboard.module.css";

const UserDashboard = () => {
    return (
        <div className={styles.dashboardContent}>
            {/* Header Section */}
            <div className={styles.welcomeHeader}>
                <h2>Hello, Candidate! 👋</h2>
                <p>Track your international journey and application progress here.</p>
            </div>

            {/* Candidate specific Stats */}
            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <div className={styles.statIcon} style={{ background: '#ecfdf5', color: '#059669' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                        </div>
                        <span className={styles.statTitle}>Active Applications</span>
                    </div>
                    <div className={styles.statValue}>12</div>
                    <div className={styles.statTrend}>+2 this week</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <div className={styles.statIcon} style={{ background: '#eff6ff', color: '#2563eb' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
                        </div>
                        <span className={styles.statTitle}>Saved Opportunities</span>
                    </div>
                    <div className={styles.statValue}>08</div>
                    <div className={styles.statTrend}>Across 4 countries</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <div className={styles.statIcon} style={{ background: '#f5f3ff', color: '#7c3aed' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                        </div>
                        <span className={styles.statTitle}>Agency Messages</span>
                    </div>
                    <div className={styles.statValue}>03</div>
                    <div className={styles.statTrend} style={{ color: '#0d9488' }}>New reply received</div>
                </div>
            </div>

            {/* Main Content: Tracking & Profile */}
            <div className={styles.contentGrid}>
                {/* Application Timeline */}
                <div className={styles.panel}>
                    <div className={styles.panelHeader}>
                        <h2>My Application Journey</h2>
                        <button className={styles.actionBtnSmall}>View All</button>
                    </div>
                    <div className={styles.timelineList}>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineDot} style={{ background: '#10b981' }}></div>
                            <div className={styles.itemContent}>
                                <h4>Visa Documentation Phase</h4>
                                <p>Germany Student Visa • <span>Assigned by EthioGlobal</span></p>
                                <div className={styles.progressBar}><div style={{ width: '65%' }}></div></div>
                            </div>
                        </div>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineDot} style={{ background: '#3b82f6' }}></div>
                            <div className={styles.itemContent}>
                                <h4>University Admission Letter</h4>
                                <p>Master's Program • <span>Received from TU Berlin</span></p>
                                <span className={styles.miniTag}>Completed</span>
                            </div>
                        </div>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineDot} style={{ background: '#94a3b8' }}></div>
                            <div className={styles.itemContent}>
                                <h4>Language Proficiency Test</h4>
                                <p>IELTS Academic • <span>Needs Result Upload</span></p>
                                <button className={styles.uploadBtnMini}>Upload Now</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Passport & Documents Side Panel */}
                <div className={styles.panel}>
                    <div className={styles.panelHeader}>
                        <h2>Documents Vault</h2>
                    </div>
                    <div className={styles.docStatusBox}>
                        <div className={styles.docItem}>
                            <div className={styles.docIcon}>📄</div>
                            <div className={styles.docInfo}>
                                <span>Passport Copy</span>
                                <small style={{ color: '#10b981' }}>Verified</small>
                            </div>
                        </div>
                        <div className={styles.docItem}>
                            <div className={styles.docIcon}>📄</div>
                            <div className={styles.docInfo}>
                                <span>Academic Transcript</span>
                                <small style={{ color: '#f59e0b' }}>Pending Review</small>
                            </div>
                        </div>
                        <div className={styles.docItem}>
                            <div className={styles.docIcon} style={{ background: '#fef2f2' }}>➕</div>
                            <div className={styles.docInfo}>
                                <span>Add New Document</span>
                                <small>Work Certs, Resume...</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
