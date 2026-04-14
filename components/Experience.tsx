'use client';

import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
    {
        title: "Full Stack Web Development with AIML Integration",
        date: "11/2024 – 03/2025",
        location: "Kolkata, India",
        points: [
            "Worked closely with UI/UX to create responsive designs for various devices.",
            "Integrated frontend with AIML heavy backends and learned about ML algorithms.",
            "Learned about End-to-End ML Pipeline Experience."
        ]
    },
    {
        title: "Full Stack Web Development Industrial Training",
        date: "12/2023 – 03/2024",
        location: "Kolkata, India",
        points: [
            "Worked closely with UI/UX to create responsive designs for various devices.",
            "Integrated and consumed RESTful APIs to enable seamless communication between frontend interfaces and backend services, ensuring efficient data flow and user functionality.",
            "Performed code reviews to ensure best practices were followed."
        ]
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-20 bg-[#0a0a0a]">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-12 text-white flex items-center justify-center gap-3"
                >
                    <Briefcase className="text-purple-500" />
                    Professional Experience
                </motion.h2>

                <div className="relative border-l-2 border-gray-800 ml-3 md:ml-6 space-y-12 h-full">
                    {experiences.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="relative pl-8 md:pl-12"
                        >
                            <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-500 ring-4 ring-purple-500/20"></span>

                            <h3 className="text-2xl font-bold text-white mb-1">{exp.title}</h3>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                                <span className="bg-gray-800 px-3 py-1 rounded-full">{exp.date}</span>
                                <span>{exp.location}</span>
                            </div>

                            <div className="glass p-6 rounded-xl text-gray-300">
                                <ul className="list-disc list-inside space-y-2">
                                    {exp.points.map((point, pointIdx) => (
                                        <li key={pointIdx}>{point}</li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
