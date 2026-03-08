import React from 'react';
import { motion } from 'framer-motion';
import Hero3D from './Hero3D';
import { FaGithub, FaArrowDown } from 'react-icons/fa';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex flex-col justify-center relative overflow-hidden bg-white">
            {/* Decorative blobs — visible subtly on all screens */}
            <div className="absolute top-[-10%] right-[-15%] w-[350px] h-[350px] md:w-[600px] md:h-[600px] bg-indigo-50 rounded-full blur-3xl opacity-60 pointer-events-none" />
            <div className="absolute bottom-[-5%] left-[-10%] w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-purple-50 rounded-full blur-3xl opacity-50 pointer-events-none" />

            <div className="z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-0 md:pb-0 md:flex md:items-center md:min-h-screen">
                <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-16 items-center w-full">
                    {/* 3D Element - Visible and correctly sized on mobile */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-[280px] sm:h-[350px] md:h-[550px] w-full flex items-center justify-center relative md:order-2"
                    >
                        <Hero3D />
                    </motion.div>

                    {/* Text content - Reordered for desktop */}
                    <div className="flex flex-col gap-5 md:gap-6 text-center md:text-left items-center md:items-start md:order-1">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="flex items-center gap-3"
                        >
                            <span className="hidden md:block w-8 h-px bg-indigo-400" />
                            <span className="text-indigo-500 font-semibold text-xs md:text-sm tracking-widest uppercase font-mono">
                                Design · Dev · Innovation
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.1 }}
                            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tighter leading-[0.88]"
                        >
                            Mohammed
                            <br />
                            <span className="relative">
                                Rizwan
                                <span className="text-indigo-500">.</span>
                            </span>
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex items-center gap-3"
                        >
                            <span className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm md:text-base font-semibold">
                                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
                                MERN Stack Developer
                            </span>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="text-slate-500 text-base md:text-lg leading-relaxed max-w-md font-medium px-4 md:px-0"
                        >
                            I build accessible, pixel-perfect, and performant web applications with a focus on minimalist design and robust architecture.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex flex-col sm:flex-row gap-3 pt-2 w-full sm:w-auto px-6 sm:px-0"
                        >
                            <a
                                href="#projects"
                                className="px-7 py-3.5 rounded-2xl bg-slate-900 text-white font-bold hover:bg-indigo-600 transition-all duration-300 shadow-lg hover:shadow-indigo-200 hover:shadow-xl text-center text-sm md:text-base min-h-0"
                            >
                                View My Work
                            </a>
                            <a
                                href="https://github.com/MohammedRizwan2"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-7 py-3.5 rounded-2xl border-2 border-slate-200 text-slate-700 font-bold hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-300 text-center flex items-center justify-center gap-2 text-sm md:text-base min-h-0"
                            >
                                <FaGithub size={16} /> GitHub
                            </a>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Scroll cue */}
            <motion.a
                href="#about"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 hover:text-indigo-500 transition-colors z-10 min-h-0"
            >
                <span className="text-xs font-semibold tracking-widest uppercase font-mono">Scroll</span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                >
                    <FaArrowDown size={12} />
                </motion.div>
            </motion.a>
        </section>
    );
};

export default Hero;
