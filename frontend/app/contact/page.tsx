"use client";

import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactPage = () => {
    // IMPORTANT: Replace "YOUR_FORM_ID_HERE" with your actual Formspree Form ID
    const [state, handleSubmit] = useForm("YOUR_FORM_ID_HERE");

    return (
        <main className="min-h-screen pt-32 pb-20 relative overflow-hidden bg-white dark:bg-slate-950 z-0">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-6 relative inline-block text-slate-900 dark:text-white">
                        Contact Us
                        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-teal-500 to-transparent rounded-full"></span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
                        Have a question about our verified study or work abroad agencies? Send us a message and we'll connect you with the right consultant.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                    {/* Contact Info Sidebar */}
                    <div className="bg-slate-50 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-lg shadow-teal-500/5">
                        <h3 className="text-2xl font-bold mb-8 text-slate-900 dark:text-white">Get in Touch</h3>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-teal-500/10 rounded-xl text-teal-600 dark:text-teal-400">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900 dark:text-white">Email Us</h4>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">support@fendelala.com</p>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm">info@fendelala.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-teal-500/10 rounded-xl text-teal-600 dark:text-teal-400">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900 dark:text-white">Call Us</h4>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">+251 911 000 111</p>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm">+251 922 000 222</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-teal-500/10 rounded-xl text-teal-600 dark:text-teal-400">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900 dark:text-white">Visit Us</h4>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Bole Road, Dembel City Center</p>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm">Addis Ababa, Ethiopia</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Formspree Form */}
                    <div className="lg:col-span-2 bg-white dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none">
                        {state.succeeded ? (
                            <div className="text-center py-12">
                                <div className="w-20 h-20 bg-teal-500/10 text-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Send className="w-10 h-10" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Message Sent Successfully!</h3>
                                <p className="text-slate-500 dark:text-slate-400">Thank you for reaching out. We will connect with the agency and get back to you within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                                        <input
                                            id="name"
                                            type="text"
                                            name="name"
                                            required
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all dark:text-white"
                                            placeholder="Abebe Balcha"
                                        />
                                        <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-500 text-sm" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</label>
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all dark:text-white"
                                            placeholder="abebe@example.com"
                                        />
                                        <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-sm" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="company" className="text-sm font-medium text-slate-700 dark:text-slate-300">Agency / Company Name (Optional)</label>
                                    <input
                                        id="company"
                                        type="text"
                                        name="company"
                                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all dark:text-white"
                                        placeholder="Are you looking for a specific agency?"
                                    />
                                    <ValidationError prefix="Company" field="company" errors={state.errors} className="text-red-500 text-sm" />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        required
                                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all resize-none dark:text-white"
                                        placeholder="Write your message here..."
                                    />
                                    <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 text-sm" />
                                </div>

                                <button
                                    type="submit"
                                    disabled={state.submitting}
                                    className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                                >
                                    {state.submitting ? 'Sending...' : 'Send Message'}
                                    {!state.submitting && <Send className="w-5 h-5" />}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
};

export default ContactPage;
