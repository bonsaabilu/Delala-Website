"use client";

import React, { useEffect, useState } from "react";
import styles from "../Dashboard.module.css";
import { apiUrl } from "../../../lib/api";

const CompanyDashboard = () => {
    const [applications, setApplications] = useState<any[]>([]);
    const [subscription, setSubscription] = useState<any>(null);
    const [loadingSubs, setLoadingSubs] = useState(false);
    const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [newMessage, setNewMessage] = useState("");

    const fetchApps = async () => {
        const token = localStorage.getItem('access_token');
        try {
            const res = await fetch(apiUrl('/applications/company'), {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            if (Array.isArray(data)) setApplications(data);
        } catch (e) {
            console.error('failed to load apps', e);
        }
    };

    useEffect(() => { fetchApps(); fetchSubscription(); }, []);

    const fetchMessages = async (applicationId: string) => {
        const token = localStorage.getItem('access_token');
        try {
            const res = await fetch(apiUrl(`/messages/application/${applicationId}`), {
                headers: token ? { Authorization: `Bearer ${token}` } : {},
            });
            const data = await res.json();
            if (Array.isArray(data)) setMessages(data);
        } catch (e) { console.error(e); }
    };

    const handleSelectApplication = (id: string) => {
        setSelectedAppId(id);
        fetchMessages(id);
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedAppId || !newMessage.trim()) return;
        const token = localStorage.getItem('access_token');
        try {
            const res = await fetch(apiUrl('/messages'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                body: JSON.stringify({ applicationId: selectedAppId, content: newMessage }),
            });
            if (res.ok) {
                setNewMessage("");
                fetchMessages(selectedAppId);
            }
        } catch (e) { console.error(e); }
    };

    const fetchSubscription = async () => {
        const token = localStorage.getItem('access_token');
        try {
            const res = await fetch(apiUrl('/subscriptions/active'), {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) setSubscription(data[0]);
        } catch (e) { console.error(e); }
    };

    const startSubscription = async () => {
        setLoadingSubs(true);
        const token = localStorage.getItem('access_token');
        const res = await fetch(apiUrl('/payments/subscription'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ amount: 1000 }), // fixed price or dynamic
        });
        const data = await res.json();
        if (data.chapaUrl) {
            window.location.href = data.chapaUrl;
        }
        setLoadingSubs(false);
    };

    const updateStatus = async (id: string, status: string) => {
        const token = localStorage.getItem('access_token');
        await fetch(apiUrl(`/applications/${id}/status`), {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ status }),
        });
        fetchApps();
    };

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
                        <span className={styles.statTitle}>Subscription</span>
                    </div>
                    {subscription ? (
                        <div className={styles.statValue}>Active until {new Date(subscription.endDate).toLocaleDateString()}</div>
                    ) : (
                        <button className={styles.primaryActionBtn} onClick={startSubscription} disabled={loadingSubs} style={{ fontSize: '0.9rem' }}>
                            {loadingSubs ? 'Processing...' : 'Start Subscription'}
                        </button>
                    )}
                </div>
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
                        {applications.length === 0 && <p style={{ padding: '2rem', textAlign: 'center' }}>No applications yet.</p>}
                        {applications.map((app) => (
                            <div
                                key={app.id}
                                className={styles.candidateItem}
                                onClick={() => handleSelectApplication(app.id)}
                                style={{ cursor: 'pointer', background: selectedAppId === app.id ? '#ecfeff' : 'white' }}
                            >
                                <div className={styles.avatarMini}>{app.fullName ? app.fullName.split(' ').map(n=>n[0]).join('') : '??'}</div>
                                <div className={styles.candInfo}>
                                    <h4>{app.fullName}</h4>
                                    <p>Applied for: {app.type === 'STUDY' ? 'Study' : 'Work'} • {new Date(app.createdAt).toLocaleString()}</p>
                                </div>
                                <div className={styles.actionGroup}>
                                    <button className={styles.approveBtn} onClick={() => updateStatus(app.id, 'ACCEPTED')}>Accept</button>
                                    <button className={styles.rejectBtn} onClick={() => updateStatus(app.id, 'REJECTED')}>Reject</button>
                                    <button className={styles.primaryActionBtn} style={{ fontSize: '0.75rem' }} onClick={async () => {
                                        const when = prompt('Enter appointment datetime (ISO format)');
                                        if (when) {
                                            const token = localStorage.getItem('access_token');
                                            await fetch(apiUrl('/appointments'), {
                                                method: 'POST',
                                                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                                                body: JSON.stringify({ applicationId: app.id, scheduledAt: when }),
                                            });
                                            alert('Appointment scheduled');
                                        }
                                    }}>Schedule</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Messaging Panel */}
                <div className={styles.panel}>
                    <div className={styles.panelHeader}>
                        <h2>Chat with Candidate</h2>
                    </div>
                    {selectedAppId ? (
                        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                            <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem', marginBottom: '1rem' }}>
                                {messages.length === 0 && (
                                    <p style={{ padding: '1rem', fontSize: '0.9rem', color: '#64748b' }}>
                                        No messages yet. Start the conversation with this candidate.
                                    </p>
                                )}
                                {messages.map((m) => (
                                    <div
                                        key={m.id}
                                        style={{
                                            marginBottom: '0.75rem',
                                            display: 'flex',
                                            justifyContent: m.senderRole === 'COMPANY' ? 'flex-end' : 'flex-start',
                                        }}
                                    >
                                        <div
                                            style={{
                                                maxWidth: '70%',
                                                padding: '0.6rem 0.9rem',
                                                borderRadius: '16px',
                                                background: m.senderRole === 'COMPANY' ? '#0f172a' : '#e2e8f0',
                                                color: m.senderRole === 'COMPANY' ? 'white' : '#0f172a',
                                                fontSize: '0.85rem',
                                            }}
                                        >
                                            <p style={{ margin: 0 }}>{m.content}</p>
                                            <small style={{ display: 'block', marginTop: '0.25rem', opacity: 0.7 }}>
                                                {new Date(m.createdAt).toLocaleString()}
                                            </small>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '0.5rem' }}>
                                <input
                                    type="text"
                                    placeholder="Write a message to this candidate..."
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    style={{
                                        flex: 1,
                                        borderRadius: '999px',
                                        border: '1px solid #e2e8f0',
                                        padding: '0.6rem 1rem',
                                        fontSize: '0.9rem',
                                    }}
                                />
                                <button
                                    type="submit"
                                    className={styles.primaryActionBtn}
                                    style={{ borderRadius: '999px' }}
                                >
                                    Send
                                </button>
                            </form>
                        </div>
                    ) : (
                        <p style={{ padding: '1.5rem', fontSize: '0.9rem', color: '#64748b' }}>
                            Select an application from the left to view and send messages.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CompanyDashboard;
