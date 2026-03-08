import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { FaXTwitter, FaInstagram } from 'react-icons/fa6';

const socials = [
    { icon: <FaGithub size={18} />, href: 'https://github.com/MohammedRizwan2', label: 'GitHub' },
    { icon: <FaLinkedin size={18} />, href: 'https://www.linkedin.com/in/mohammed-rizwan-a644b2266/', label: 'LinkedIn' },
    { icon: <FaXTwitter size={18} />, href: 'https://x.com/MohammedRi68986', label: 'X' },
    { icon: <FaInstagram size={18} />, href: 'https://www.instagram.com/_mohammed._.rizwan/', label: 'Instagram' },
    { icon: <FaEnvelope size={18} />, href: 'mailto:mohammedrizwanta65@gmail.com', label: 'Email' },
];

const Footer = () => {
    return (
        <footer className="bg-slate-950 text-white">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-12 md:py-16">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Logo + tagline */}
                    <div className="text-center md:text-left">
                        <a href="#" className="text-2xl font-black tracking-tighter min-h-0">
                            MR<span className="text-indigo-400">.</span>
                        </a>
                        <p className="text-slate-500 text-sm mt-1 font-medium">
                            MERN Stack Developer
                        </p>
                    </div>

                    {/* Social icons */}
                    <div className="flex items-center gap-2">
                        {socials.map((s) => (
                            <a
                                key={s.label}
                                href={s.href}
                                target={s.href.startsWith('mailto') ? '_self' : '_blank'}
                                rel="noopener noreferrer"
                                aria-label={s.label}
                                className="w-10 h-10 flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all duration-200 min-h-0"
                            >
                                {s.icon}
                            </a>
                        ))}
                    </div>

                    {/* Copyright */}
                    <p className="text-slate-500 text-sm font-medium">
                        © {new Date().getFullYear()} Mohammed Rizwan
                    </p>
                </div>

                {/* Bottom separator + back-to-top */}
                <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-slate-600 text-xs font-mono">
                        Designed & Built with ❤️ using React + Tailwind
                    </p>
                    <a
                        href="#"
                        className="text-xs font-bold text-slate-500 hover:text-indigo-400 transition-colors flex items-center gap-1.5 min-h-0"
                    >
                        ↑ Back to Top
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
