import React from 'react';
import { motion } from 'framer-motion';
import Hero3D from './Hero3D';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-12 md:pt-0 md:pb-0 bg-white">
            <div className="z-10 w-full max-w-7xl px-4 grid md:grid-cols-2 gap-8 items-center">
                <div className="text-left order-2 md:order-1">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-slate-500 font-bold mb-4 tracking-widest uppercase text-xs md:text-sm"
                    >
                        Design &middot; Development &middot; Innovation
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl sm:text-6xl md:text-8xl font-black text-slate-900 mb-6 tracking-tighter leading-[0.9]"
                    >
                        Mohammed <br />
                        <span className="text-slate-400">Rizwan.</span>
                    </motion.h1>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-xl sm:text-2xl md:text-4xl font-bold text-slate-600 mb-6 md:mb-8"
                    >
                        MERN Stack Developer
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-base md:text-lg text-slate-600 mb-8 md:mb-10 max-w-lg leading-relaxed font-medium"
                    >
                        I build accessible, pixel-perfect, and performant web applications with a focus on minimalist design and robust architecture.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <a
                            href="#projects"
                            className="px-8 py-4 rounded-full bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all duration-300 shadow-lg hover:shadow-xl text-center"
                        >
                            View Work
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-4 rounded-full border-2 border-slate-200 text-slate-900 font-bold hover:border-slate-900 transition-all duration-300 text-center"
                        >
                            Contact Me
                        </a>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="order-1 md:order-2 h-[400px] md:h-[600px] w-full flex items-center justify-center relative z-10"
                >
                    <Hero3D />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
