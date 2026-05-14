"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import styles from "../../Dashboard.module.css";
import { apiUrl } from "../../../../lib/api";

const UserProfile = () => {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);

    // Form state
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [hasPassport, setHasPassport] = useState(false);
    const [profilePicture, setProfilePicture] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        const token = localStorage.getItem('access_token');
        const userId = localStorage.getItem('user_id');

        if (!userId) {
            setLoading(false);
            return;
        }

        try {
            const res = await fetch(apiUrl(`/user/${userId}`), {
                headers: {
                    Authorization: `Bearer ${token}`
                },
            });
            const text = await res.text();
            let data = null;
            try { data = text ? JSON.parse(text) : null; } catch (e) { }
            if (res.ok && data) {
                setUser(data);
                setFullName(data.fullName || "");
                setEmail(data.email || "");
                setPhone(data.phone || "");
                setHasPassport(data.hasPassport || false);
                setPreviewUrl(data.profilePicture || null);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setProfilePicture(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage("");

        const token = localStorage.getItem('access_token');
        const userId = localStorage.getItem('user_id');

        if (!userId) return;

        const formData = new FormData();
        if (fullName !== user?.fullName) formData.append("fullName", fullName);
        if (email !== user?.email) formData.append("email", email);
        if (phone !== user?.phone) formData.append("phone", phone);
        if (hasPassport !== user?.hasPassport) formData.append("hasPassport", String(hasPassport));

        if (profilePicture) {
            formData.append("profilePicture", profilePicture);
        }

        try {
            const res = await fetch(apiUrl(`/user/${userId}`), {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            if (res.ok) {
                const text = await res.text();
                let updated = null;
                try { updated = text ? JSON.parse(text) : null; } catch (e) { }

                if (updated) {
                    setUser(updated);
                }
                setIsEditing(false);
                setMessage("Profile updated successfully!");
                // Also update header profile picture localstorage or dispatch event (optional)
                localStorage.setItem("profile_picture", updated?.profilePicture || previewUrl || "");
            } else {
                setMessage("Failed to update profile.");
            }
        } catch (e) {
            console.error(e);
            setMessage("Error updating profile.");
        }
    };

    if (loading) return <div>Loading profile...</div>;

    if (!user) return <div style={{ padding: '2rem' }}>Error loading profile data. Ensure you are signed in.</div>;

    return (
        <div className={styles.dashboardContent}>
            <div className={styles.welcomeHeader}>
                <h2>My Profile</h2>
                <p>Manage your personal information and profile picture.</p>
            </div>

            <div className={styles.panel} style={{ maxWidth: '600px' }}>
                {message && (
                    <div style={{
                        padding: '1rem',
                        background: message.includes("Error") || message.includes("Failed") ? '#fef2f2' : '#dcfce3',
                        color: message.includes("Error") || message.includes("Failed") ? '#991b1b' : '#166534',
                        borderRadius: '8px',
                        marginBottom: '1rem',
                        border: message.includes("Error") || message.includes("Failed") ? '1px solid #f87171' : '1px solid #86efac'
                    }}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div
                            style={{
                                width: '100px',
                                height: '100px',
                                borderRadius: '50%',
                                background: '#e2e8f0',
                                overflow: 'hidden',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative'
                            }}
                        >
                            {previewUrl ? (
                                <img src={previewUrl} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <span style={{ fontSize: '2.5rem', color: '#64748b', fontWeight: 'bold' }}>
                                    {fullName?.charAt(0)?.toUpperCase() || 'U'}
                                </span>
                            )}
                        </div>
                        {isEditing ? (
                            <div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    ref={fileInputRef}
                                    style={{ display: 'none' }}
                                    onChange={handleFileChange}
                                />
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    style={{ padding: '0.6rem 1rem', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem', color: '#334155' }}
                                >
                                    Change Picture
                                </button>
                            </div>
                        ) : null}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontWeight: 600, fontSize: '0.9rem', color: '#0f172a' }}>Full Name</label>
                        <input
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            disabled={!isEditing}
                            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', color: !isEditing ? '#64748b' : '#0f172a', background: !isEditing ? '#f8fafc' : 'white' }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontWeight: 600, fontSize: '0.9rem', color: '#0f172a' }}>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={!isEditing}
                            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', color: !isEditing ? '#64748b' : '#0f172a', background: !isEditing ? '#f8fafc' : 'white' }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontWeight: 600, fontSize: '0.9rem', color: '#0f172a' }}>Phone Number</label>
                        <input
                            type="text"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            disabled={!isEditing}
                            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', color: !isEditing ? '#64748b' : '#0f172a', background: !isEditing ? '#f8fafc' : 'white' }}
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                        <input
                            type="checkbox"
                            id="hasPassport"
                            checked={hasPassport}
                            onChange={(e) => setHasPassport(e.target.checked)}
                            disabled={!isEditing}
                            style={{ width: '1.1rem', height: '1.1rem' }}
                        />
                        <label htmlFor="hasPassport" style={{ fontSize: '0.95rem', cursor: isEditing ? 'pointer' : 'default', color: '#334155' }}>
                            I have a valid passport
                        </label>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
                        {!isEditing ? (
                            <button
                                type="button"
                                onClick={() => setIsEditing(true)}
                                className={styles.primaryActionBtn}
                                style={{ borderRadius: '999px', padding: '0.8rem 1.5rem', fontSize: '0.95rem' }}
                            >
                                Edit Profile
                            </button>
                        ) : (
                            <>
                                <button
                                    type="submit"
                                    className={styles.primaryActionBtn}
                                    style={{ borderRadius: '999px', padding: '0.8rem 2rem', fontSize: '0.95rem' }}
                                >
                                    Save Changes
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsEditing(false);
                                        // Revert changes
                                        setFullName(user?.fullName || "");
                                        setEmail(user?.email || "");
                                        setPhone(user?.phone || "");
                                        setHasPassport(user?.hasPassport || false);
                                        setPreviewUrl(user?.profilePicture || null);
                                        setProfilePicture(null);
                                    }}
                                    style={{ padding: '0.8rem 1.5rem', borderRadius: '999px', border: '1px solid #cbd5e1', background: 'white', cursor: 'pointer', fontWeight: 600, color: '#334155', fontSize: '0.95rem' }}
                                >
                                    Cancel
                                </button>
                            </>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserProfile;
