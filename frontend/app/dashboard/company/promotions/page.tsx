"use client";

import React, { useState, useEffect } from "react";
import styles from "../Dashboard.module.css";
import { apiUrl } from "../../../lib/api";

const PromotionsPage = () => {
    const [promotions, setPromotions] = useState<any[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ title: '', description: '', type: 'STUDY', isVisible: true });

    useEffect(() => {
        fetchPromotions();
    }, []);

    const fetchPromotions = async () => {
        const res = await fetch(apiUrl('/companies/my/promotions'), {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
        });
        const data = await res.json();
        if (Array.isArray(data)) setPromotions(data);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await fetch(apiUrl('/companies/my/promotions'), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('access_token')}`
            },
            body: JSON.stringify(formData)
        });
        setShowModal(false);
        fetchPromotions();
    };

    const handleDelete = async (id: string) => {
        await fetch(apiUrl(`/companies/my/promotions/${id}`), {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${localStorage.getItem('access_token')}` }
        });
        fetchPromotions();
    };

    return (
        <div className={styles.dashboardContent}>
            <div className={styles.welcomeHeader}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <div>
                        <h2>Promotions & Listings 📣</h2>
                        <p>Manage how your agency appears on the Study and Work Abroad pages.</p>
                    </div>
                    <button onClick={() => setShowModal(true)} className={styles.primaryActionBtn}>Add New Promotion</button>
                </div>
            </div>

            <div className={styles.statsGrid}>
                {promotions.map((promo: any) => (
                    <div key={promo.id} className={styles.statCard}>
                        <div className={styles.statHeader}>
                            <span className={styles.statTitle}>{promo.type} ABROAD</span>
                            <span style={{ fontSize: '0.7rem', background: promo.isVisible ? '#f0fdf4' : '#f1f5f9', color: promo.isVisible ? '#16a34a' : '#64748b', padding: '0.2rem 0.5rem', borderRadius: '10px' }}>
                                {promo.isVisible ? 'Visible' : 'Hidden'}
                            </span>
                        </div>
                        <h3 style={{ margin: '0.5rem 0', fontSize: '1.1rem' }}>{promo.title}</h3>
                        <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>{promo.description}</p>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button onClick={() => handleDelete(promo.id)} style={{ padding: '0.4rem', background: '#fef2f2', color: '#ef4444', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem' }}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div style={{ background: 'white', padding: '2rem', borderRadius: '20px', width: '400px' }}>
                        <h3>New Promotion</h3>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                            <input type="text" placeholder="Title" required onChange={e => setFormData({ ...formData, title: e.target.value })} style={{ padding: '0.8rem', borderRadius: '10px', border: '1px solid #e2e8f0' }} />
                            <textarea placeholder="Description" required onChange={e => setFormData({ ...formData, description: e.target.value })} style={{ padding: '0.8rem', borderRadius: '10px', border: '1px solid #e2e8f0' }} />
                            <select onChange={e => setFormData({ ...formData, type: e.target.value })} style={{ padding: '0.8rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                                <option value="STUDY">Study Abroad</option>
                                <option value="WORK">Work Abroad</option>
                            </select>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button type="submit" className={styles.primaryActionBtn} style={{ flex: 1 }}>Create</button>
                                <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, border: 'none', background: '#f1f5f9', borderRadius: '14px' }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PromotionsPage;
