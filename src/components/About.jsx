import React from 'react';
import { motion } from 'framer-motion';
import ProfileImage from '../assets/images/profile.jpeg';

const About = () => {
    return (
        <section id="about" className="py-32 relative bg-white">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-5xl mx-auto"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-12 flex items-center gap-6 before:content-[''] before:block before:w-12 before:h-[3px] before:bg-slate-900 after:content-[''] after:block after:w-12 after:h-[3px] after:bg-slate-900">
                        About Me
                    </h2>

                    <div className="grid md:grid-cols-2 gap-16 items-start">
                        {/* Image/Graphic Placeholder */}
                        <div className="relative group">
                            {/* Removed colorful gradient blob */}
                            <div className="absolute -inset-2 bg-slate-100 rounded-2xl -z-10 group-hover:scale-105 transition-transform duration-500" />
                            <div className="relative aspect-[4/5] rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden border border-slate-200 shadow-2xl">
                                <img src={ProfileImage} alt="Mohammed Rizwan" className="w-full h-full object-cover" />
                            </div>
                        </div>

                        {/* Content */}
                        <div className="space-y-8">
                            <div className="prose prose-lg text-slate-600 font-medium leading-relaxed">
                                <p>
                                    Hello! I'm Mohammed Rizwan, a dedicated <span className="text-slate-900 font-bold bg-slate-100 px-1 rounded">MERN Stack Developer</span> based in [Location].
                                    I enjoy creating sophisticated digital experiences that live on the internet. My journey started in [Year] when I decided to try editing custom Tumblr themes — demonstrating that hacking together HTML & CSS can be both fun and powerful.
                                </p>
                                <p>
                                    Fast-forward to today, and I’ve had the privilege of building high-performance web applications.
                                    My main focus is engineering accessible, inclusive products with clean code and modern architecture.
                                </p>
                                <p>
                                    I am continuously learning. Currently, I am expanding my knowledge in <span className="text-slate-900 font-bold border-b-2 border-slate-900">TypeScript</span> and <span className="text-slate-900 font-bold border-b-2 border-slate-900">Next.js</span>.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-6 uppercase tracking-wider">Core Technologies</h3>
                                <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-slate-600 font-bold font-mono">
                                    <li className="flex items-center gap-3">
                                        <span className="w-2 h-2 bg-slate-900 rounded-full"></span> JavaScript (ES6+)
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <span className="w-2 h-2 bg-slate-900 rounded-full"></span> React
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <span className="w-2 h-2 bg-slate-900 rounded-full"></span> Node.js
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <span className="w-2 h-2 bg-slate-900 rounded-full"></span> Express
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <span className="w-2 h-2 bg-slate-900 rounded-full"></span> MongoDB
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <span className="w-2 h-2 bg-slate-900 rounded-full"></span> TypeScript
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
