import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import TiltCard from './TiltCard';

const projects = [
    {
        title: 'SuperKicks',
        description: 'A fullStack E-Commerce website. Features include user authentication, product search, cart management, and payment gateway integration.',
        tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux'],
        github: 'https://github.com/MohammedRizwan2/SuperKicks',
        live: 'https://superkicks.store/',
        category: 'Full Stack',
        accent: 'from-violet-500 to-indigo-500',
        image: 'https://via.placeholder.com/600x400/ede9fe/7c3aed?text=SuperKicks'
    },
    {
        title: 'Task Management App',
        description: 'A collaborative task management tool with real-time updates. Users can create boards, lists, and cards to organize their workflow efficiently.',
        tech: ['React', 'Firebase', 'Tailwind CSS', 'DnD Kit'],
        github: 'https://github.com/MohammedRizwan2',
        live: '#',
        category: 'Frontend',
        accent: 'from-cyan-500 to-teal-500',
        image: 'https://via.placeholder.com/600x400/cffafe/0891b2?text=Task+App'
    },
    {
        title: 'Social Media Dashboard',
        description: 'An analytics dashboard for social media accounts. Visualizes engagement metrics using charts and provides actionable insights.',
        tech: ['Next.js', 'TypeScript', 'Chart.js', 'PostgreSQL'],
        github: 'https://github.com/MohammedRizwan2',
        live: '#',
        category: 'Full Stack',
        accent: 'from-orange-500 to-pink-500',
        image: 'https://via.placeholder.com/600x400/fef3c7/d97706?text=Dashboard'
    },
    {
        title: 'AI Image Generator',
        description: 'An application that uses OpenAI API to generate unique images based on user prompts. Includes a community showcase and sharing features.',
        tech: ['React', 'OpenAI API', 'Cloudinary', 'Tailwind'],
        github: 'https://github.com/MohammedRizwan2',
        live: '#',
        category: 'AI / ML',
        accent: 'from-green-500 to-emerald-500',
        image: 'https://via.placeholder.com/600x400/d1fae5/059669?text=AI+Generator'
    }
];

const ProjectCard = ({ project, index }) => (
    <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xl transition-all duration-500 group h-full flex flex-col">
        {/* Image + Category Badge */}
        <div className="relative overflow-hidden bg-slate-100">
            <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-10`} />
            <img
                src={project.image}
                alt={project.title}
                className="w-full h-40 md:h-48 object-cover transform group-hover:scale-105 transition-transform duration-700"
                style={{ minHeight: '10rem' }}
            />
            <span className={`absolute top-3 left-3 text-xs font-bold font-mono text-white bg-gradient-to-r ${project.accent} px-3 py-1 rounded-full`}>
                {project.category}
            </span>
            {/* Number badge */}
            <span className="absolute top-3 right-3 text-xs font-black text-slate-400 font-mono">
                0{index + 1}
            </span>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 flex flex-col flex-grow">
            <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2 tracking-tight">
                {project.title}
            </h3>
            <p className="text-slate-500 mb-5 text-sm md:text-base leading-relaxed flex-grow font-medium">
                {project.description}
            </p>

            {/* Tech Stack - Refined */}
            <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tech.map((t) => (
                    <span key={t} className="text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-0.5 rounded-md font-mono border border-slate-100">
                        {t}
                    </span>
                ))}
            </div>

            {/* Links - Minimalist */}
            <div className="flex gap-4 mt-auto pt-4 border-t border-slate-50">
                <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-600 hover:text-indigo-600 font-bold transition-all min-h-0"
                >
                    <FaGithub className="text-base" />
                    <span>Code</span>
                </a>
                {project.live !== '#' && (
                    <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-indigo-600 font-bold transition-all min-h-0"
                    >
                        <FaExternalLinkAlt className="text-sm" />
                        <span>Live</span>
                    </a>
                )}
            </div>
        </div>
    </div>
);

const Projects = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: targetRef });
    const x = useTransform(scrollYProgress, [0, 1], ['1%', '-75%']);

    return (
        <section ref={targetRef} id="projects" className="relative bg-white py-20 md:py-0 md:h-[300vh]">
            {/* Top border gradient */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />

            {/* ── MOBILE LAYOUT ── */}
            <div className="md:hidden container mx-auto px-5">
                {/* Header */}
                <div className="mb-10 text-center">
                    <p className="text-indigo-500 font-mono text-xs font-bold tracking-widest uppercase mb-3">03. Projects</p>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                        Featured <span className="text-slate-300">Work</span>
                    </h2>
                    <p className="text-slate-500 text-base mt-3 font-medium">
                        A showcase of my recent projects.
                    </p>
                </div>

                {/* Cards */}
                <div className="flex flex-col gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                        >
                            <ProjectCard project={project} index={index} />
                        </motion.div>
                    ))}
                </div>

                {/* View all */}
                <div className="flex items-center justify-center pt-10 pb-2">
                    <a
                        href="https://github.com/MohammedRizwan2"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border-2 border-slate-200 text-slate-700 font-bold hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-300 text-sm min-h-0"
                    >
                        View All on GitHub →
                    </a>
                </div>
            </div>

            {/* ── DESKTOP HORIZONTAL SCROLL LAYOUT ── */}
            <div className="hidden md:flex sticky top-0 h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-14 px-16 items-stretch">
                    {/* Intro panel */}
                    <div className="flex flex-col justify-center min-w-[28vw] pl-8">
                        <p className="text-indigo-500 font-mono text-sm font-bold tracking-widest uppercase mb-4">03. Projects</p>
                        <motion.h2
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            className="text-7xl lg:text-8xl font-black text-slate-900 mb-6 leading-none tracking-tighter"
                        >
                            Featured <br />
                            <span className="text-slate-200">Work</span>
                        </motion.h2>
                        <p className="text-slate-500 text-lg max-w-sm font-medium">
                            A showcase of my recent work, featuring full-stack applications and complex UI implementations.
                        </p>
                        <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mt-6 font-mono">
                            Scroll Down ↓
                        </p>
                    </div>

                    {/* Project cards */}
                    {projects.map((project, index) => (
                        <TiltCard
                            key={index}
                            className="min-w-[420px] xl:min-w-[500px] h-[72vh] self-center"
                            options={{ max: 5, scale: 1.02, speed: 400 }}
                        >
                            <ProjectCard project={project} index={index} />
                        </TiltCard>
                    ))}

                    {/* End panel — view all */}
                    <div className="min-w-[18vw] flex items-center justify-center">
                        <a
                            href="https://github.com/MohammedRizwan2"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-col items-center gap-4 text-slate-400 hover:text-indigo-600 transition-colors duration-300 min-h-0"
                        >
                            <FaGithub size={36} />
                            <span className="text-base font-bold">View All Archives →</span>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
