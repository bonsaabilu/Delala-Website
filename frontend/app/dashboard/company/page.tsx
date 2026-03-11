"use client";

import React from "react";
import styles from "../Dashboard.module.css";

const CompanyDashboard = () => {
    return (
        <div className={styles.dashboardContent}>
            {/* Header Section */}
            <div className={styles.welcomeHeader}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <div>
                        <h2>Agency Control Center 🏢</h2>
                        <p>Manage your candidates, post opportunities, and track your agency's performance.</p>
                    </div>
                    <button className={styles.primaryActionBtn}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                        Post Opportunity
                    </button>
                </div>
            </div>

            {/* Agency specific Stats */}
            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <div className={styles.statIcon} style={{ background: '#fef2f2', color: '#ef4444' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                        </div>
                        <span className={styles.statTitle}>Total Candidates</span>
                    </div>
                    <div className={styles.statValue}>1,280</div>
                    <div className={styles.statTrend} style={{ color: '#10b981' }}>↑ 12% growth</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <div className={styles.statIcon} style={{ background: '#fff7ed', color: '#f59e0b' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                        </div>
                        <span className={styles.statTitle}>Pending Reviews</span>
                    </div>
                    <div className={styles.statValue}>42</div>
                    <div className={styles.statTrend} style={{ color: '#ef4444' }}>Requires attention</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statHeader}>
                        <div className={styles.statIcon} style={{ background: '#f0fdf4', color: '#16a34a' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" /></svg>
                        </div>
                        <span className={styles.statTitle}>Active Jobs</span>
                    </div>
                    <div className={styles.statValue}>15</div>
                    <div className={styles.statTrend}>Live on portal</div>
                </div>
            </div>

            {/* Main Content: Pipeline & Quick Tools */}
            <div className={styles.contentGrid}>
                {/* Recruitment Pipeline */}
                <div className={styles.panel}>
                    <div className={styles.panelHeader}>
                        <h2>Application Pipeline</h2>
                        <div className={styles.filterTabs}>
                            <span className={styles.activeTab}>New</span>
                            <span>Interview</span>
                            <span>Visa</span>
                        </div>
                    </div>
                    <div className={styles.candidateList}>
                        <div className={styles.candidateItem}>
                            <div className={styles.avatarMini}>AB</div>
                            <div className={styles.candInfo}>
                                <h4>Abebe Bikila</h4>
                                <p>Applied for: Master's in IT • 2 hours ago</p>
                            </div>
                            <div className={styles.actionGroup}>
                                <button className={styles.approveBtn}>Accept</button>
                                <button className={styles.rejectBtn}>Reject</button>
                            </div>
                        </div>
                        <div className={styles.candidateItem}>
                            <div className={styles.avatarMini}>TK</div>
                            <div className={styles.candInfo}>
                                <h4>Tigist Ketema</h4>
                                <p>Applied for: Nursing Program • 5 hours ago</p>
                            </div>
                            <div className={styles.actionGroup}>
                                <button className={styles.approveBtn}>Accept</button>
                                <button className={styles.rejectBtn}>Reject</button>
                            </div>
                        </div>
                        <div className={styles.candidateItem}>
                            <div className={styles.avatarMini}>MA</div>
                            <div className={styles.candInfo}>
                                <h4>Mulu Alamirew</h4>
                                <p>Applied for: Software Job • 1 day ago</p>
                            </div>
                            <div className={styles.actionGroup}>
                                <button className={styles.approveBtn}>Accept</button>
                                <button className={styles.rejectBtn}>Reject</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Agency Management Panel */}
                <div className={styles.panel}>
                    <div className={styles.panelHeader}>
                        <h2>Agency Insights</h2>
                    </div>
                    <div className={styles.insightBox}>
                        <div className={styles.insightItem}>
                            <div className={styles.insightCircle} style={{ borderColor: '#10b981' }}>
                                <span>88%</span>
                            </div>
                            <p>Success Rate</p>
                        </div>
                        <hr className={styles.panelDivider} />
                        <div style={{ width: '100%' }}>
                            <h4 style={{ fontSize: '0.85rem', marginBottom: '1rem', color: '#64748b' }}>Quick Tips</h4>
                            <ul className={styles.tipsList}>
                                <li>Respond to candidates within 24h</li>
                                <li>Update your license documents</li>
                                <li>Verify your supported countries</li>
                            </ul>
                        </div>
                        <button className={styles.secondaryActionBtn}>Agency Settings</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompanyDashboard;
