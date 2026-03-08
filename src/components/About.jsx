import React from 'react';
import { motion } from 'framer-motion';
import ProfileImage from '../assets/images/profile.jpeg';

const techs = [
    'JavaScript (ES6+)',
    'React',
    'Node.js',
    'Express',
    'MongoDB',
    'TypeScript',
];

const stats = [
    { value: '2+', label: 'Years Coding' },
    { value: '10+', label: 'Projects Built' },
    { value: '100%', label: 'Passion' },
];

const About = () => {
    return (
        <section id="about" className="py-20 md:py-32 relative bg-white overflow-hidden">
            {/* Subtle background decoration */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />

            <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 md:mb-16"
                >
                    <p className="text-indigo-500 font-mono text-xs font-bold tracking-widest uppercase mb-3">01. About</p>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
                        About Me
                    </h2>
                </motion.div>

                <div className="flex flex-col md:grid md:grid-cols-5 gap-10 md:gap-16 items-start">
                    {/* Image Column — 2/5 width on desktop */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="md:col-span-2 relative"
                    >
                        {/* Image container with decorative frame */}
                        <div className="relative max-w-xs mx-auto md:max-w-none">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl transform rotate-3" />
                            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border-4 border-white shadow-2xl">
                                <img
                                    src={ProfileImage}
                                    alt="Mohammed Rizwan"
                                    className="w-full h-full object-cover"
                                />
                                {/* Overlay gradient at bottom */}
                                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-900/40 to-transparent" />
                            </div>
                            {/* Floating badge */}
                            <motion.div
                                animate={{ y: [0, -6, 0] }}
                                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                                className="absolute -bottom-4 -right-4 md:-right-6 bg-white rounded-2xl shadow-xl px-4 py-3 border border-slate-100"
                            >
                                <p className="text-xs text-slate-500 font-semibold">Stack</p>
                                <p className="text-sm font-black text-slate-900">MERN</p>
                            </motion.div>
                        </div>

                        {/* Stats — mobile: row, desktop below image */}
                        <div className="grid grid-cols-3 gap-3 mt-10">
                            {stats.map((s) => (
                                <div key={s.label} className="text-center p-3 rounded-2xl bg-slate-50 border border-slate-100">
                                    <p className="text-xl md:text-2xl font-black text-indigo-600">{s.value}</p>
                                    <p className="text-xs text-slate-500 font-semibold mt-0.5 leading-tight">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Content Column — 3/5 width on desktop */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="md:col-span-3 space-y-6"
                    >
                        <div className="space-y-4 text-slate-600 text-base md:text-lg leading-relaxed font-medium">
                            <p>
                                Hello! I'm <span className="font-bold text-slate-900 bg-indigo-50 px-1.5 py-0.5 rounded-md">Mohammed Rizwan</span>, a dedicated MERN Stack Developer passionate about creating sophisticated digital experiences. My journey started when I first explored the web and realized that HTML & CSS could bring ideas to life.
                            </p>
                            <p>
                                Fast-forward to today, I've had the privilege of building high-performance, accessible web applications with clean code and modern architecture.
                            </p>
                            <p>
                                Currently expanding my knowledge in{' '}
                                <span className="font-bold text-slate-900 border-b-2 border-indigo-400">TypeScript</span> and{' '}
                                <span className="font-bold text-slate-900 border-b-2 border-indigo-400">Next.js</span>.
                            </p>
                        </div>

                        {/* Core Technologies */}
                        <div className="pt-4">
                            <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-widest font-mono">
                                Core Technologies
                            </h3>
                            <ul className="grid grid-cols-2 gap-2.5">
                                {techs.map((tech) => (
                                    <li
                                        key={tech}
                                        className="flex items-center gap-3 text-sm text-slate-600 font-semibold font-mono bg-slate-50 rounded-xl px-4 py-3 border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50 transition-all duration-200"
                                    >
                                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full flex-shrink-0" />
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* CTA */}
                        <div className="pt-2">
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 border-b-2 border-indigo-300 hover:border-indigo-600 transition-all duration-200 pb-0.5 min-h-0"
                            >
                                Let's work together →
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
