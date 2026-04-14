'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Link from 'next/link';

const projects = [
    {
        title: "Signature Flow",
        description: "The web application is for creating digital signatures and downloading it in pdf format.",
        tags: ["React", "PDF generation"],
        link: "https://rad-nougat-dba16a.netlify.app/",
        github: "https://github.com/LAZYCODER19/Signature_Pdf"
    },
    {
        title: "Chat Web Application",
        description: "A chat web application designed for seamless user interaction.",
        tags: ["Real-time", "Socket", "Web"],
        link: "https://full-stack-chatapp-otia.onrender.com/login",
        github: "https://github.com/LAZYCODER19/Full_Stack_ChatApp"
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            duration: 0.5
        }
    }
};

export default function Projects() {
    return (
        <section id="projects" className="py-20 bg-gradient-to-b from-[#0f172a] to-[#0a0a0a]">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl md:text-4xl font-bold mb-12 text-center text-white"
                >
                    Featured <span className="text-blue-500">Projects</span>
                </motion.h2>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
                >
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            className="project-card glass group rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 border border-transparent bg-slate-900/50"
                        >
                            <div className="p-8 h-full flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                        {project.title}
                                    </h3>
                                    <div className="flex gap-3">
                                        <Link href={project.github} className="text-gray-400 hover:text-white"><Github size={20} /></Link>
                                        <Link href={project.link} className="text-gray-400 hover:text-white"><ExternalLink size={20} /></Link>
                                    </div>
                                </div>

                                <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
