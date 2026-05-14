"use client";

import React, { useEffect, useState } from "react";
import styles from "../Dashboard.module.css";
import { apiUrl } from "../../../lib/api";

const AdminDashboard = () => {
    const [pendingCompanies, setPendingCompanies] = useState<any[]>([]);
    const [approvedCompanies, setApprovedCompanies] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'pending' | 'approved'>('pending');

    useEffect(() => {
        fetchAllCompanies();
    }, []);

    const fetchAllCompanies = async () => {
        setLoading(true);
        try {
            const [pendingRes, approvedRes] = await Promise.all([
                fetch(apiUrl('/admin/pending-companies'), {
                    headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
                }),
                fetch(apiUrl('/admin/approved-companies'), {
                    headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
                })
            ]);

            const pendingData = await pendingRes.json();
            const approvedData = await approvedRes.json();

            setPendingCompanies(Array.isArray(pendingData) ? pendingData : []);
            setApprovedCompanies(Array.isArray(approvedData) ? approvedData : []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (id: string, action: 'approve' | 'reject') => {
        try {
            const endpoint = action === 'approve' ? 'approve-company' : 'reject-company';
            await fetch(apiUrl(`/admin/${endpoint}/${id}`), {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('access_token')}`
                }
            });
            fetchAllCompanies();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className={styles.dashboardContent}>
            <div className={styles.welcomeHeader}>
                <h2>Admin Control Panel 🛡️</h2>
                <p>Verify and manage company registrations.</p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <button
                    onClick={() => setActiveTab('pending')}
                    style={{
                        padding: '0.8rem 1.5rem',
                        borderRadius: '12px',
                        border: 'none',
                        background: activeTab === 'pending' ? '#0d9488' : '#e2e8f0',
                        color: activeTab === 'pending' ? 'white' : '#64748b',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}>
                    Pending Approvals ({pendingCompanies.length})
                </button>
                <button
                    onClick={() => setActiveTab('approved')}
                    style={{
                        padding: '0.8rem 1.5rem',
                        borderRadius: '12px',
                        border: 'none',
                        background: activeTab === 'approved' ? '#0d9488' : '#e2e8f0',
                        color: activeTab === 'approved' ? 'white' : '#64748b',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}>
                    Approved Companies ({approvedCompanies.length})
                </button>
            </div>

            {activeTab === 'pending' && (
                <div className={styles.panel}>
                    <div className={styles.panelHeader}>
                        <h2>Pending Approvals</h2>
                    </div>
                    {loading ? <p style={{ padding: '1rem' }}>Loading...</p> : (
                        <div className={styles.candidateList}>
                            {pendingCompanies.length === 0 ? <p style={{ padding: '1rem' }}>No pending registrations.</p> : pendingCompanies.map((company: any) => (
                                <div key={company.id} className={styles.candidateItem}>
                                    <div className={styles.avatarMini}>{company.companyName.charAt(0)}</div>
                                    <div className={styles.candInfo}>
                                        <h4>{company.companyName}</h4>
                                        <p>{company.email} • {company.phone}</p>
                                        <div style={{ marginTop: '0.5rem' }}>
                                            <a href={company.licenseDocument} target="_blank" rel="noreferrer" style={{ fontSize: '0.8rem', color: '#0d9488', marginRight: '1rem' }}>View License</a>
                                            {company.registrationDocument && <a href={company.registrationDocument} target="_blank" rel="noreferrer" style={{ fontSize: '0.8rem', color: '#0d9488' }}>View Reg Doc</a>}
                                        </div>
                                    </div>
                                    <div className={styles.actionGroup}>
                                        <button onClick={() => handleAction(company.id, 'approve')} className={styles.approveBtn}>Approve</button>
                                        <button onClick={() => handleAction(company.id, 'reject')} className={styles.rejectBtn}>Reject</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'approved' && (
                <div className={styles.panel}>
                    <div className={styles.panelHeader}>
                        <h2>Approved Companies</h2>
                    </div>
                    {loading ? <p style={{ padding: '1rem' }}>Loading...</p> : (
                        <div className={styles.candidateList}>
                            {approvedCompanies.length === 0 ? <p style={{ padding: '1rem' }}>No approved companies yet.</p> : approvedCompanies.map((company: any) => (
                                <div key={company.id} className={styles.candidateItem}>
                                    <div className={styles.avatarMini} style={{ background: '#10b981' }}>{company.companyName.charAt(0)}</div>
                                    <div className={styles.candInfo}>
                                        <h4>{company.companyName}</h4>
                                        <p>{company.email} • {company.phone}</p>
                                        {company.approvedAt && (
                                            <p style={{ fontSize: '0.8rem', color: '#10b981', marginTop: '0.2rem', fontWeight: 'bold' }}>
                                                Approved on: {new Date(company.approvedAt).toLocaleDateString()}
                                            </p>
                                        )}
                                        <div style={{ marginTop: '0.5rem' }}>
                                            <a href={company.licenseDocument} target="_blank" rel="noreferrer" style={{ fontSize: '0.8rem', color: '#0d9488', marginRight: '1rem' }}>View License</a>
                                            {company.registrationDocument && <a href={company.registrationDocument} target="_blank" rel="noreferrer" style={{ fontSize: '0.8rem', color: '#0d9488' }}>View Reg Doc</a>}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
