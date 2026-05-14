"use client";
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import ApplicationForm from '../../components/ApplicationForm';
import { apiUrl } from '../../../lib/api';

const CompanyProfilePage = () => {
    const params = useParams();
    const { id } = params as { id: string };
    const [company, setCompany] = useState<any>(null);
    const [testimonials, setTestimonials] = useState<any[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res1 = await fetch(apiUrl(`/companies/${id}`));
                const comp = await res1.json();
                setCompany(comp);

                const res2 = await fetch(apiUrl(`/testimonials/company/${id}`));
                const t = await res2.json();
                if (Array.isArray(t)) setTestimonials(t);
            } catch (e) { console.error(e); }
        };
        if (id) fetchData();
    }, [id]);

    if (!company) return <p>Loading...</p>;

    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [msg, setMsg] = useState('');

    const submitTestimonial = async () => {
        const token = localStorage.getItem('access_token');
        try {
            const res = await fetch(apiUrl('/testimonials'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({ companyId: id, rating, comment, applicationId: '' }),
            });
            if (res.ok) {
                setMsg('Thank you for your feedback.');
                setComment('');
                fetch(apiUrl(`/testimonials/company/${id}`)).then(r=>r.json()).then(d=>Array.isArray(d)&&setTestimonials(d));
            } else {
                const err = await res.json();
                setMsg(err.message || 'Failed');
            }
        } catch (e) { setMsg('Error submitting'); }
    };

    return (
        <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <h1>{company.companyName}</h1>
            {company.logoUrl && <Image src={company.logoUrl} alt="logo" width={120} height={60} />}
            <p>{company.description}</p>
            <p><strong>Countries:</strong> {company.countriesSupported?.join(', ')}</p>
            {company.videoUrl && (
                <div style={{ margin: '2rem 0' }}>
                    <iframe src={company.videoUrl} width="100%" height="315" title="promo video" />
                </div>
            )}
            <h2>Testimonials</h2>
            {testimonials.length === 0 && <p>No testimonials yet.</p>}
            <ul>
                {testimonials.map((t) => (
                    <li key={t.id} style={{ marginBottom: '1rem' }}>
                        <p>"{t.comment}"</p>
                        <small>Rating: {t.rating}/5</small>
                    </li>
                ))}
            </ul>
            {localStorage.getItem('access_token') && (
                <div style={{ marginTop: '2rem' }}>
                    <h3>Leave a Testimonial</h3>
                    {msg && <p>{msg}</p>}
                    <div>
                        <label>Rating:</label>
                        <select value={rating} onChange={e=>setRating(Number(e.target.value))}>
                            {[1,2,3,4,5].map(n=> <option key={n} value={n}>{n}</option>)}
                        </select>
                    </div>
                    <div>
                        <label>Comment:</label>
                        <textarea value={comment} onChange={e=>setComment(e.target.value)} rows={3} />
                    </div>
                    <button onClick={submitTestimonial}>Submit</button>
                </div>
            )}
            {localStorage.getItem('access_token') ? (
                <div style={{ marginTop: '2rem' }}>
                    <h3>Apply with this Agency</h3>
                    <ApplicationForm type="WORK" companyId={id} />
                </div>
            ) : (
                <Link href="/register">Register or Login to Apply</Link>
            )}
        </main>
    );
};

export default CompanyProfilePage;
