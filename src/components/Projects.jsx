import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import TiltCard from './TiltCard';

const projects = [
    {
        title: 'E-Commerce Platform',
        description: 'A full-featured e-commerce platform built with MERN stack. Features include user authentication, product search, cart management, and payment gateway integration.',
        tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux'],
        github: 'https://github.com/MohammedRizwan2',
        live: '#',
        image: 'https://via.placeholder.com/600x400/f1f5f9/94a3b8?text=E-Commerce' // Light placeholder
    },
    {
        title: 'Task Management App',
        description: 'A collaborative task management tool with real-time updates. Users can create boards, lists, and cards to organize their workflow efficiently.',
        tech: ['React', 'Firebase', 'Tailwind CSS', 'DnD Kit'],
        github: 'https://github.com/MohammedRizwan2',
        live: '#',
        image: 'https://via.placeholder.com/600x400/f1f5f9/94a3b8?text=Task+App'
    },
    {
        title: 'Social Media Dashboard',
        description: 'An analytics dashboard for social media accounts. Visualizes engagement metrics using charts and provides actionable insights.',
        tech: ['Next.js', 'TypeScript', 'Chart.js', 'PostgreSQL'],
        github: 'https://github.com/MohammedRizwan2',
        live: '#',
        image: 'https://via.placeholder.com/600x400/f1f5f9/94a3b8?text=Dashboard'
    },
    {
        title: 'AI Image Generator',
        description: 'An application that uses OpenAI API to generate unique images based on user prompts. Includes a community showcase and sharing features.',
        tech: ['React', 'OpenAI API', 'Cloudinary', 'Tailwind'],
        github: 'https://github.com/MohammedRizwan2',
        live: '#',
        image: 'https://via.placeholder.com/600x400/f1f5f9/94a3b8?text=AI+Gen'
    }
];

const ProjectCard = ({ project }) => (
    <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xl transition-all duration-500 group h-full flex flex-col relative">
        {/* Image Container */}
        <div className="relative h-48 md:h-3/5 overflow-hidden bg-slate-100">
            <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
        </div>

        {/* Content */}
        <div className="p-6 md:p-10 flex flex-col flex-grow relative z-20 bg-white">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-3 tracking-tight">
                {project.title}
            </h3>
            <p className="text-slate-600 mb-6 text-sm md:text-base leading-relaxed flex-grow font-medium">
                {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                    <span key={t} className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full uppercase tracking-wide">
                        {t}
                    </span>
                ))}
            </div>

            {/* Links */}
            <div className="flex gap-6 mt-auto">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-900 hover:text-slate-600 font-bold transition-all group/link">
                    <FaGithub className="text-xl" />
                    <span className="border-b-2 border-slate-900 group-hover/link:border-slate-600">View Code</span>
                </a>
                <a href={project.live} className="flex items-center gap-2 text-slate-900 hover:text-slate-600 font-bold transition-all group/link">
                    <FaExternalLinkAlt className="text-lg" />
                    <span className="border-b-2 border-slate-900 group-hover/link:border-slate-600">Live Demo</span>
                </a>
            </div>
        </div>
    </div>
);

const Projects = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-75%"]);

    return (
        <section ref={targetRef} id="projects" className="relative bg-white py-16 md:py-0 md:h-[300vh]">
            {/* Mobile Layout (Vertical Stack) */}
            <div className="md:hidden container mx-auto px-4 space-y-12">
                <div className="mb-10 text-center">
                    <h2 className="text-4xl font-black text-slate-900 mb-4 leading-none tracking-tighter">
                        Featured Projects
                    </h2>
                    <p className="text-slate-600 text-lg font-medium">
                        A showcase of my recent work.
                    </p>
                </div>
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <ProjectCard project={project} />
                    </motion.div>
                ))}
                <div className="flex items-center justify-center pt-8 text-slate-400">
                    <a href="https://github.com/MohammedRizwan2" target="_blank" rel="noopener noreferrer" className="text-lg font-bold hover:text-slate-900 transition-colors flex items-center gap-2">
                        View All Archives <span className="text-xl">&rarr;</span>
                    </a>
                </div>
            </div>

            {/* Desktop Layout (Horizontal Scroll) */}
            <div className="hidden md:flex sticky top-0 h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-16 px-16">
                    <div className="flex flex-col justify-center min-w-[30vw] pl-10">
                        <motion.h2
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-6xl md:text-8xl font-black text-slate-900 mb-6 leading-none tracking-tighter"
                        >
                            Featured <br />
                            <span className="text-slate-300">Projects</span>
                        </motion.h2>
                        <p className="text-slate-600 text-xl max-w-md font-medium">
                            A showcase of my recent work, featuring full-stack applications and complex UI implementations.
                            <br /><br />
                            <span className="text-sm text-slate-400 uppercase tracking-widest font-bold">Scroll Down &rarr;</span>
                        </p>
                    </div>

                    {projects.map((project, index) => (
                        <TiltCard key={index} className="min-w-[400px] md:min-w-[600px] h-[70vh]" options={{ max: 5, scale: 1.02, speed: 400 }}>
                            <ProjectCard project={project} />
                        </TiltCard>
                    ))}
                    <div className="min-w-[20vw] flex items-center justify-center text-slate-400">
                        <a href="https://github.com/MohammedRizwan2" target="_blank" rel="noopener noreferrer" className="text-xl font-bold hover:text-slate-900 transition-colors flex items-center gap-2">
                            View All Archives <span className="text-2xl">&rarr;</span>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
