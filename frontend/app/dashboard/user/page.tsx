"use client";

import React, { useEffect, useState } from "react";
import styles from "../Dashboard.module.css";
import { apiUrl } from "../../../lib/api";

const UserDashboard = () => {
    const [applications, setApplications] = useState<any[]>([]);
    const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [newMessage, setNewMessage] = useState("");

    const fetchApps = async () => {
        const token = localStorage.getItem('access_token');
        try {
            const res = await fetch(apiUrl('/applications/my'), {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                const text = await res.text();
                const data = text ? JSON.parse(text) : [];
                if (Array.isArray(data)) setApplications(data);
            }
        } catch (e) { console.error(e); }
    };

    useEffect(() => { fetchApps(); }, []);

    const fetchMessages = async (applicationId: string) => {
        const token = localStorage.getItem('access_token');
        try {
            const res = await fetch(apiUrl(`/messages/application/${applicationId}`), {
                headers: token ? { Authorization: `Bearer ${token}` } : {},
            });
            if (res.ok) {
                const text = await res.text();
                const data = text ? JSON.parse(text) : [];
                if (Array.isArray(data)) setMessages(data);
            }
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
                    <div className={styles.statValue}>{applications.length}</div>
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
                        {applications.map((app) => (
                            <div
                                key={app.id}
                                className={styles.timelineItem}
                                onClick={() => handleSelectApplication(app.id)}
                                style={{ cursor: 'pointer', background: selectedAppId === app.id ? '#ecfeff' : 'transparent' }}
                            >
                                <div className={styles.timelineDot} style={{ background: app.status === 'ACCEPTED' ? '#10b981' : app.status === 'REJECTED' ? '#ef4444' : '#3b82f6' }}></div>
                                <div className={styles.itemContent}>
                                    <h4>{app.type === 'STUDY' ? 'Study Application' : 'Work Application'}</h4>
                                    <p>{app.destination} • <span>{new Date(app.createdAt).toLocaleDateString()}</span></p>
                                    {app.status === 'PENDING' && <span className={styles.miniTag}>Pending</span>}
                                    {app.status === 'ACCEPTED' && <span className={styles.miniTag}>Accepted</span>}
                                    {app.status === 'REJECTED' && <span className={styles.miniTag}>Rejected</span>}
                                </div>
                            </div>
                        ))}
                        {applications.length === 0 && <p style={{ padding: '2rem', textAlign: 'center' }}>No applications found.</p>}
                    </div>
                </div>

                {/* Messaging Panel */}
                <div className={styles.panel}>
                    <div className={styles.panelHeader}>
                        <h2>Conversation with Agency</h2>
                    </div>
                    {selectedAppId ? (
                        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                            <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem', marginBottom: '1rem' }}>
                                {messages.length === 0 && (
                                    <p style={{ padding: '1rem', fontSize: '0.9rem', color: '#64748b' }}>
                                        No messages yet. Start the conversation with your agency.
                                    </p>
                                )}
                                {messages.map((m) => (
                                    <div
                                        key={m.id}
                                        style={{
                                            marginBottom: '0.75rem',
                                            display: 'flex',
                                            justifyContent: m.senderRole === 'USER' ? 'flex-end' : 'flex-start',
                                        }}
                                    >
                                        <div
                                            style={{
                                                maxWidth: '70%',
                                                padding: '0.6rem 0.9rem',
                                                borderRadius: '16px',
                                                background: m.senderRole === 'USER' ? '#0d9488' : '#e2e8f0',
                                                color: m.senderRole === 'USER' ? 'white' : '#0f172a',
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
                                    placeholder="Write a message to your agency..."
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

export default UserDashboard;
