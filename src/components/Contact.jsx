import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { FaXTwitter, FaInstagram } from 'react-icons/fa6';
import emailjs from '@emailjs/browser';

const socialLinks = [
    {
        icon: <FaEnvelope size={18} />,
        label: 'Email',
        value: 'mohammedrizwanta65@gmail.com',
        href: 'mailto:mohammedrizwanta65@gmail.com',
        accent: 'bg-red-50 border-red-100 text-red-500',
    },
    {
        icon: <FaGithub size={18} />,
        label: 'GitHub',
        value: 'github.com/MohammedRizwan2',
        href: 'https://github.com/MohammedRizwan2',
        accent: 'bg-slate-100 border-slate-200 text-slate-700',
    },
    {
        icon: <FaLinkedin size={18} />,
        label: 'LinkedIn',
        value: 'mohammed-rizwan',
        href: 'https://www.linkedin.com/in/mohammed-rizwan-a644b2266/',
        accent: 'bg-blue-50 border-blue-100 text-blue-600',
    },
    {
        icon: <FaXTwitter size={18} />,
        label: 'X (Twitter)',
        value: '@MohammedRi68986',
        href: 'https://x.com/MohammedRi68986',
        accent: 'bg-slate-100 border-slate-200 text-slate-800',
    },
    {
        icon: <FaInstagram size={18} />,
        label: 'Instagram',
        value: '@_mohammed._.rizwan',
        href: 'https://www.instagram.com/_mohammed._.rizwan/',
        accent: 'bg-pink-50 border-pink-100 text-pink-500',
    },
];

const FloatingLabelInput = ({ type = 'text', name, label, required, rows }) => {
    const [focused, setFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);
    const Tag = rows ? 'textarea' : 'input';

    return (
        <div className="relative">
            <Tag
                type={type}
                name={name}
                required={required}
                rows={rows}
                onFocus={() => setFocused(true)}
                onBlur={(e) => {
                    setFocused(false);
                    setHasValue(!!e.target.value);
                }}
                onChange={(e) => setHasValue(!!e.target.value)}
                className={`w-full bg-white border rounded-2xl px-5 pt-6 pb-3 text-slate-900 placeholder-transparent focus:outline-none transition-all duration-200 font-medium resize-none peer ${focused
                    ? 'border-indigo-400 ring-2 ring-indigo-100'
                    : 'border-slate-200 hover:border-slate-300'
                    }`}
            />
            <label
                className={`absolute left-5 transition-all duration-200 pointer-events-none font-medium ${focused || hasValue
                    ? 'top-2 text-xs text-indigo-500'
                    : 'top-1/2 -translate-y-1/2 text-sm text-slate-400'
                    } ${rows && !focused && !hasValue ? 'top-4 translate-y-0' : ''}`}
            >
                {label}
            </label>
        </div>
    );
};

const Contact = () => {
    const form = useRef();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccess(false);
        setError(false);

        emailjs
            .sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                form.current,
                { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
            )
            .then(
                () => {
                    setLoading(false);
                    setSuccess(true);
                    form.current.reset();
                    setTimeout(() => setSuccess(false), 5000);
                },
                (err) => {
                    setLoading(false);
                    setError(true);
                    console.error('FAILED...', err.text);
                    setTimeout(() => setError(false), 5000);
                }
            );
    };

    return (
        <section id="contact" className="py-20 md:py-32 relative bg-white overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />
            {/* Decorative blob */}
            <div className="absolute bottom-0 right-0 w-72 h-72 md:w-96 md:h-96 bg-indigo-50 rounded-full blur-3xl opacity-40 pointer-events-none" />

            <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 md:mb-16 text-center lg:text-left"
                >
                    <p className="text-indigo-500 font-mono text-xs font-bold tracking-widest uppercase mb-3">04. Contact</p>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                        Get In Touch
                    </h2>
                    <p className="text-slate-500 text-base md:text-lg mt-4 max-w-lg font-medium">
                        Currently open to new opportunities. Whether you have a question or just want to say hi — my inbox is always open!
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-5 gap-10 md:gap-14 items-start">
                    {/* Social Links col */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="lg:col-span-2 space-y-4"
                    >
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-mono mb-5 text-center lg:text-left">
                            Find Me On
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target={s.href.startsWith('mailto') ? '_self' : '_blank'}
                                    rel="noopener noreferrer"
                                    className="flex items-center lg:items-center gap-4 p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:border-indigo-200 hover:bg-indigo-50 hover:shadow-sm transition-all duration-200 group min-h-0"
                                >
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${s.accent}`}>
                                        {s.icon}
                                    </div>
                                    <div className="min-w-0 flex-grow">
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">{s.label}</p>
                                        <p className="text-sm font-semibold text-slate-700 truncate">{s.value}</p>
                                    </div>
                                    <FaArrowRight size={12} className="ml-auto text-slate-300 group-hover:text-indigo-400 transition-colors flex-shrink-0" />
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Contact Form col - Simplified for Minimalism */}
                    <motion.form
                        ref={form}
                        onSubmit={sendEmail}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-3 space-y-4"
                    >
                        <h3 className="text-xl font-black text-slate-900 mb-6">Send a Message</h3>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <FloatingLabelInput name="name" label="Your Name" required />
                            <FloatingLabelInput type="email" name="email" label="Email Address" required />
                        </div>

                        <FloatingLabelInput name="message" label="Your Message" required rows={5} />

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-indigo-600 transition-all duration-300 flex items-center justify-center gap-2 text-sm md:text-base min-h-0 border-0 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {loading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                <>
                                    Send Message <FaPaperPlane className="text-sm" />
                                </>
                            )}
                        </button>

                        {success && (
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-green-600 font-semibold text-center text-sm bg-green-50 p-3 rounded-xl border border-green-100"
                            >
                                ✓ Message sent successfully! I'll get back to you soon.
                            </motion.p>
                        )}
                        {error && (
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-red-500 font-semibold text-center text-sm bg-red-50 p-3 rounded-xl border border-red-100"
                            >
                                ✗ Failed to send. Please try again or email me directly.
                            </motion.p>
                        )}
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
