import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { FaXTwitter, FaInstagram } from 'react-icons/fa6';
import emailjs from '@emailjs/browser';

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
                {
                    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
                }
            )
            .then(
                () => {
                    setLoading(false);
                    setSuccess(true);
                    form.current.reset();
                    setTimeout(() => setSuccess(false), 5000);
                },
                (error) => {
                    setLoading(false);
                    setError(true);
                    console.error('FAILED...', error.text);
                    setTimeout(() => setError(false), 5000);
                }
            );
    };
    return (
        <section id="contact" className="py-32 relative bg-white border-t border-slate-200">
            <div className="container mx-auto px-4 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                        Get In Touch
                    </h2>
                    <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div className="flex items-start gap-6 group">
                            <div className="bg-slate-100 p-4 rounded-xl text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                                <FaEnvelope size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-1">Email</h3>
                                <p className="text-slate-500 font-medium">mohammedrizwanta65@gmail.com</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-6 group">
                            <div className="bg-slate-100 p-4 rounded-xl text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                                <FaGithub size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-1">GitHub</h3>
                                <a href="https://github.com/MohammedRizwan2" className="text-slate-500 font-medium hover:text-slate-900 transition-colors border-b border-transparent hover:border-slate-900">github.com/MohammedRizwan2</a>
                            </div>
                        </div>
                        <div className="flex items-start gap-6 group">
                            <div className="bg-slate-100 p-4 rounded-xl text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                                <FaLinkedin size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-1">LinkedIn</h3>
                                <a href="https://www.linkedin.com/in/mohammed-rizwan-a644b2266/" className="text-slate-500 font-medium hover:text-slate-900 transition-colors border-b border-transparent hover:border-slate-900">linkedin.com/in/mohammed-rizwan</a>
                            </div>
                        </div>
                        <div className="flex items-start gap-6 group">
                            <div className="bg-slate-100 p-4 rounded-xl text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                                <FaXTwitter size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-1">X (Twitter)</h3>
                                <a href="https://x.com/MohammedRi68986" className="text-slate-500 font-medium hover:text-slate-900 transition-colors border-b border-transparent hover:border-slate-900">x.com/MohammedRi68986</a>
                            </div>
                        </div>
                        <div className="flex items-start gap-6 group">
                            <div className="bg-slate-100 p-4 rounded-xl text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                                <FaInstagram size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-1">Instagram</h3>
                                <a href="https://www.instagram.com/_mohammed._.rizwan/" className="text-slate-500 font-medium hover:text-slate-900 transition-colors border-b border-transparent hover:border-slate-900">@_mohammed._.rizwan</a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.form
                        ref={form}
                        onSubmit={sendEmail}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6 bg-slate-50 p-8 rounded-3xl border border-slate-200"
                    >
                        <div>
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                required
                                className="w-full bg-white border border-slate-200 rounded-xl px-5 py-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-all font-medium"
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                required
                                className="w-full bg-white border border-slate-200 rounded-xl px-5 py-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-all font-medium"
                            />
                        </div>
                        <div>
                            <textarea
                                name="message"
                                rows="4"
                                placeholder="Message"
                                required
                                className="w-full bg-white border border-slate-200 rounded-xl px-5 py-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-all resize-none font-medium"
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {loading ? 'Sending...' : 'Send Message'} <FaPaperPlane className="text-sm" />
                        </button>
                        {success && (
                            <p className="text-green-600 font-medium text-center">Message sent successfully!</p>
                        )}
                        {error && (
                            <p className="text-red-500 font-medium text-center">Failed to send message. Please try again.</p>
                        )}
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
