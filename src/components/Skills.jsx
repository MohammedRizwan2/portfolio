import React from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiTypescript, SiMysql, SiTailwindcss, SiRedux, SiFirebase } from 'react-icons/si';

const skills = [
    { name: 'HTML5', icon: <FaHtml5 />, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100', hover: 'hover:bg-orange-100' },
    { name: 'CSS3', icon: <FaCss3Alt />, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100', hover: 'hover:bg-blue-100' },
    { name: 'JavaScript', icon: <FaJs />, color: 'text-yellow-500', bg: 'bg-yellow-50', border: 'border-yellow-100', hover: 'hover:bg-yellow-100' },
    { name: 'React', icon: <FaReact />, color: 'text-cyan-500', bg: 'bg-cyan-50', border: 'border-cyan-100', hover: 'hover:bg-cyan-100' },
    { name: 'Tailwind', icon: <SiTailwindcss />, color: 'text-teal-500', bg: 'bg-teal-50', border: 'border-teal-100', hover: 'hover:bg-teal-100' },
    { name: 'Node.js', icon: <FaNodeJs />, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100', hover: 'hover:bg-green-100' },
    { name: 'Express', icon: <SiExpress />, color: 'text-slate-800', bg: 'bg-slate-100', border: 'border-slate-200', hover: 'hover:bg-slate-200' },
    { name: 'MongoDB', icon: <SiMongodb />, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100', hover: 'hover:bg-green-100' },
    { name: 'MySQL', icon: <SiMysql />, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100', hover: 'hover:bg-blue-100' },
    { name: 'TypeScript', icon: <SiTypescript />, color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200', hover: 'hover:bg-blue-100' },
    { name: 'Git', icon: <FaGitAlt />, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100', hover: 'hover:bg-orange-100' },
    { name: 'Redux', icon: <SiRedux />, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100', hover: 'hover:bg-purple-100' },
    { name: 'Firebase', icon: <SiFirebase />, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100', hover: 'hover:bg-amber-100' },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.07 }
    }
};

const item = {
    hidden: { opacity: 0, scale: 0.85, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 15 } }
};

const Skills = () => {
    return (
        <section id="skills" className="py-20 md:py-32 relative bg-slate-50 overflow-hidden">
            {/* Top border gradient */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />

            {/* Subtle grid texture */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-50" />

            <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 md:mb-16"
                >
                    <p className="text-indigo-500 font-mono text-xs font-bold tracking-widest uppercase mb-3">02. Skills</p>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                        Technical <span className="text-slate-400">Expertise</span>
                    </h2>
                    <p className="text-slate-500 mt-4 text-base md:text-lg max-w-xl font-medium">
                        A comprehensive toolkit that powers my development workflow.
                    </p>
                </motion.div>

                {/* Skills Grid — 3 cols mobile, 4 md, 5 lg */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '-80px' }}
                    className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3 md:gap-4"
                >
                    {skills.map((skill) => (
                        <motion.div
                            key={skill.name}
                            variants={item}
                            whileHover={{ y: -6, transition: { duration: 0.2 } }}
                            whileTap={{ scale: 0.95 }}
                            className={`group relative flex flex-col items-center justify-center gap-2.5 p-3 md:p-5 rounded-2xl border ${skill.bg} ${skill.border} ${skill.hover} transition-all duration-300 cursor-default aspect-square`}
                        >
                            <div className={`text-3xl md:text-4xl ${skill.color} transition-transform duration-300 group-hover:scale-110`}>
                                {skill.icon}
                            </div>
                            <span className="text-[10px] md:text-xs text-slate-600 font-bold text-center leading-tight">
                                {skill.name}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
