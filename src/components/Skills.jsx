import React from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiTypescript, SiMysql, SiTailwindcss, SiRedux, SiFirebase } from 'react-icons/si';

const skills = [
    { name: 'HTML5', icon: <FaHtml5 className="text-orange-500" /> },
    { name: 'CSS3', icon: <FaCss3Alt className="text-blue-500" /> },
    { name: 'JavaScript', icon: <FaJs className="text-yellow-400" /> },
    { name: 'React', icon: <FaReact className="text-cyan-500" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-400" /> },
    { name: 'Node.js', icon: <FaNodeJs className="text-green-600" /> },
    { name: 'Express', icon: <SiExpress className="text-slate-900" /> }, // Dark icon for light theme
    { name: 'MongoDB', icon: <SiMongodb className="text-green-600" /> },
    { name: 'MySQL', icon: <SiMysql className="text-blue-600" /> },
    { name: 'TypeScript', icon: <SiTypescript className="text-blue-600" /> },
    { name: 'Git', icon: <FaGitAlt className="text-orange-600" /> },
    { name: 'Redux', icon: <SiRedux className="text-purple-600" /> },
    { name: 'Firebase', icon: <SiFirebase className="text-yellow-500" /> },
];

const Skills = () => {
    // Animation variants for stacked staggered effect
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section id="skills" className="py-32 relative bg-slate-50 border-t border-slate-200">
            {/* Subtle grid pattern for texture */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                        Technical <span className="text-slate-400">Expertise</span>
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg font-medium">
                        A comprehensive sophisticated toolkit that powers my development workflow.
                    </p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
                >
                    {skills.map((skill) => (
                        <motion.div
                            key={skill.name}
                            variants={item}
                            className="group relative"
                        >
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-slate-200 to-slate-300 rounded-xl opacity-0 group-hover:opacity-100 blur transition duration-500" />
                            <div className="relative bg-white rounded-xl p-6 flex flex-col items-center justify-center gap-4 border border-slate-100 h-full hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-lg">
                                <div className="text-5xl transition-all duration-300 transform group-hover:scale-110">
                                    {skill.icon}
                                </div>
                                <span className="text-slate-600 font-bold group-hover:text-slate-900 transition-colors">
                                    {skill.name}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
