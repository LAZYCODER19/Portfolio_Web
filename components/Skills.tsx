'use client';

import { motion } from 'framer-motion';
import {
    FaJava, FaJs, FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaDatabase, FaBug, FaCogs, FaSyncAlt, FaNetworkWired
} from 'react-icons/fa';
import {
    SiNextdotjs, SiExpress, SiRedux, SiTailwindcss, SiMongodb, SiMysql, SiPrisma, SiTypescript, SiPostgresql, SiDocker, SiGreensock
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc'; // For general coding/DSA

const skillsData = [
    {
        category: "Languages & Core",
        items: [
            { name: "Java", icon: <FaJava className="text-red-500" /> },
            { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
            { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
            { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
            { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
            { name: "Problem-Solving", icon: <VscCode className="text-green-500" /> },
            { name: "DSA", icon: <VscCode className="text-purple-500" /> },
            { name: "OOP", icon: <VscCode className="text-blue-400" /> },
            { name: "SDLC", icon: <FaCogs className="text-gray-400" /> },
            { name: "Agile Development", icon: <FaSyncAlt className="text-green-400" /> },
            { name: "Debugging", icon: <FaBug className="text-red-400" /> }
        ]
    },
    {
        category: "Frameworks & Libraries",
        items: [
            { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
            { name: "React.js", icon: <FaReact className="text-blue-400" /> },
            { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
            { name: "Express.js", icon: <SiExpress className="text-gray-400" /> },
            { name: "Redux", icon: <SiRedux className="text-purple-600" /> },
            { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
            { name: "REST API", icon: <FaNetworkWired className="text-purple-400" /> },
            { name: "GSAP", icon: <SiGreensock className="text-green-500" /> },
            { name: "Zustand", icon: <FaCogs className="text-gray-400" /> }
        ]
    },
    {
        category: "Databases & Tools",
        items: [
            { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
            { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-400" /> },
            { name: "MySQL", icon: <SiMysql className="text-blue-500" /> },
            { name: "DBMS", icon: <FaDatabase className="text-gray-400" /> },
            { name: "Prisma ORM", icon: <SiPrisma className="text-white" /> },
            { name: "Docker", icon: <SiDocker className="text-blue-500" /> },
            { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
            { name: "GitHub", icon: <FaGithub className="text-white" /> }
        ]
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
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

export default function Skills() {
    return (
        <section id="skills" className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#0f172a]">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-12 text-center text-white"
                >
                    Technical <span className="text-blue-500">Skills</span>
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {skillsData.map((group, idx) => (
                        <motion.div
                            key={idx}
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            className="skill-card glass p-6 rounded-2xl border-t border-blue-500/20"
                        >
                            <h3 className="text-xl font-semibold mb-6 text-gray-200 border-b border-gray-700 pb-2">{group.category}</h3>
                            <div className="flex flex-wrap gap-3">
                                {group.items.map((skill) => (
                                    <motion.div
                                        key={skill.name}
                                        variants={itemVariants}
                                        className="flex items-center gap-2 px-3 py-2 bg-gray-800/50 text-gray-300 text-sm rounded-lg border border-gray-700 hover:border-blue-500 hover:bg-gray-800 transition-all cursor-default group"
                                    >
                                        <span className="text-lg group-hover:scale-110 transition-transform duration-200">{skill.icon}</span>
                                        <span className="group-hover:text-white transition-colors">{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
