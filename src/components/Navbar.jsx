import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter, FaInstagram } from 'react-icons/fa6';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Lock body scroll when menu is open
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const navLinks = [
        { name: 'About', href: '#about', num: '01' },
        { name: 'Skills', href: '#skills', num: '02' },
        { name: 'Projects', href: '#projects', num: '03' },
        { name: 'Contact', href: '#contact', num: '04' },
    ];

    const socials = [
        { icon: <FaGithub size={18} />, href: 'https://github.com/MohammedRizwan2', label: 'GitHub' },
        { icon: <FaLinkedin size={18} />, href: 'https://www.linkedin.com/in/mohammed-rizwan-a644b2266/', label: 'LinkedIn' },
        { icon: <FaXTwitter size={18} />, href: 'https://x.com/MohammedRi68986', label: 'X' },
        { icon: <FaInstagram size={18} />, href: 'https://www.instagram.com/_mohammed._.rizwan/', label: 'Instagram' },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-white/90 backdrop-blur-xl shadow-sm border-b border-slate-100'
                    : 'bg-transparent'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        {/* Logo */}
                        <a
                            href="#"
                            className="text-xl md:text-2xl font-black text-slate-900 tracking-tighter min-h-0"
                            onClick={closeMenu}
                        >
                            MR<span className="text-indigo-500">.</span>
                        </a>

                        {/* Desktop Menu - Hidden on mobile */}
                        <div className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="relative group px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200 min-h-0"
                                >
                                    <span className="text-indigo-400 text-xs font-mono mr-1">{link.num}.</span>
                                    {link.name}
                                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-indigo-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                                </a>
                            ))}
                        </div>

                        {/* Desktop Socials - Hidden on mobile */}
                        <div className="hidden md:flex items-center gap-3">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className="w-9 h-9 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-all duration-200 min-h-0"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>

                        {/* Mobile Hamburger - Visible by default, hidden on md */}
                        <div className="flex md:hidden">
                            <button
                                onClick={toggleMenu}
                                aria-label="Toggle menu"
                                className="relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors duration-200 border-0 min-h-0 p-0"
                            >
                                <motion.span
                                    animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                                    transition={{ duration: 0.25 }}
                                    className="w-5 h-0.5 bg-slate-900 rounded-full block"
                                />
                                <motion.span
                                    animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                                    transition={{ duration: 0.2 }}
                                    className="w-3.5 h-0.5 bg-slate-900 rounded-full block self-end mr-1"
                                />
                                <motion.span
                                    animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                                    transition={{ duration: 0.25 }}
                                    className="w-5 h-0.5 bg-slate-900 rounded-full block"
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            {/* Full-screen Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
                        animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
                        exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
                        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                        className="fixed inset-0 z-40 bg-white md:hidden flex flex-col"
                    >
                        <div className="flex flex-col justify-between h-full px-8 pt-24 pb-12">
                            {/* Nav Links */}
                            <nav className="space-y-2">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: -30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -30 }}
                                        transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
                                    >
                                        <a
                                            href={link.href}
                                            onClick={closeMenu}
                                            className="group flex items-baseline gap-4 py-4 border-b border-slate-100 min-h-0"
                                        >
                                            <span className="text-xs font-mono text-indigo-400 font-bold w-6">{link.num}</span>
                                            <span className="text-4xl font-black text-slate-900 tracking-tight group-hover:text-indigo-500 transition-colors duration-200">
                                                {link.name}
                                            </span>
                                        </a>
                                    </motion.div>
                                ))}
                            </nav>

                            {/* Bottom: socials + email */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                transition={{ delay: 0.5 }}
                                className="space-y-6"
                            >
                                <div className="flex gap-5">
                                    {socials.map((s) => (
                                        <a
                                            key={s.label}
                                            href={s.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={s.label}
                                            className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 transition-all duration-200 min-h-0"
                                        >
                                            {s.icon}
                                        </a>
                                    ))}
                                </div>
                                <p className="text-slate-400 text-sm font-medium font-mono">
                                    mohammedrizwanta65@gmail.com
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
