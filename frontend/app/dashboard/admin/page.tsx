"use client";

import React, { useEffect, useState } from "react";
import styles from "../Dashboard.module.css";

const AdminDashboard = () => {
    const [pendingCompanies, setPendingCompanies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPending();
    }, []);

    const fetchPending = async () => {
        try {
            const res = await fetch('http://localhost:5000/admin/pending-companies', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('access_token')}`
                }
            });
            const data = await res.json();
            setPendingCompanies(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (id: string, action: 'approve' | 'reject') => {
        try {
            const endpoint = action === 'approve' ? 'approve-company' : 'reject-company';
            await fetch(`http://localhost:5000/admin/${endpoint}/${id}`, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('access_token')}`
                }
            });
            fetchPending();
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

            <div className={styles.panel}>
                <div className={styles.panelHeader}>
                    <h2>Pending Approvals</h2>
                </div>
                {loading ? <p>Loading...</p> : (
                    <div className={styles.candidateList}>
                        {pendingCompanies.length === 0 ? <p>No pending registrations.</p> : pendingCompanies.map((company: any) => (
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
        </div>
    );
};

export default AdminDashboard;
