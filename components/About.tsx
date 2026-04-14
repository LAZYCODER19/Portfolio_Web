'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".about-item", {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const education = [
        {
            degree: "B.Tech",
            institution: "Future Institute of Engineering and Management",
            year: "09/2022 – 06/2026",
            location: "Kolkata, India"
        },
        {
            degree: "Higher Secondary",
            institution: "Jyotirmoy Public School",
            year: "03/2020 – 04/2022",
            location: "Kolkata, India"
        },
        {
            degree: "Secondary",
            institution: "St.Stephen's School",
            year: "03/2020",
            location: "Kolkata, India"
        }
    ];

    return (
        <section id="about" className="py-20 bg-[#0a0a0a]" ref={containerRef}>
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row gap-12">

                    {/* Bio Section */}
                    <div className="md:w-1/2 about-item">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white flex items-center gap-2">
                            <span className="w-2 h-8 bg-blue-500 rounded-full inline-block"></span>
                            About Me
                        </h2>
                        <div className="glass p-8 rounded-2xl text-gray-300 leading-relaxed text-lg">
                            <p className="mb-4">
                                I am a Computer Science Engineering (B.Tech) student, graduating in 2026, with a strong foundation in full-stack development and core computer science concepts. I specialize in building scalable and responsive applications using technologies like <strong className="text-blue-400">JavaScript, React, and Node.js</strong>, with hands-on experience across both frontend and backend development.
                            </p>
                            <p className="mb-4">
                                I have a solid understanding of the Software Development Life Cycle (SDLC) and actively apply best practices in design, development, testing, and deployment. I am skilled in debugging, performance optimization, and writing clean, maintainable code, ensuring efficient and reliable applications.
                            </p>
                            <p>
                                A strong problem solver and effective communicator, I thrive in collaborative, team-oriented environments. I am passionate about learning new technologies and continuously improving my skill set, with the goal of contributing to high-impact projects and growing as a versatile full-stack engineer.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-400">
                                <div className="flex items-center gap-2">
                                    <MapPin size={16} /> Kolkata, India
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Education Section */}
                    <div className="md:w-1/2 about-item">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white flex items-center gap-2">
                            <span className="w-2 h-8 bg-purple-500 rounded-full inline-block"></span>
                            Education
                        </h2>
                        <div className="space-y-6">
                            {education.map((edu, idx) => (
                                <div key={idx} className="glass p-6 rounded-xl border-l-4 border-l-purple-500 hover:bg-white/5 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                                        <span className="text-sm text-gray-400 bg-gray-800 px-2 py-1 rounded">{edu.year}</span>
                                    </div>
                                    <p className="text-purple-300 mb-1 flex items-center gap-2">
                                        <GraduationCap size={16} /> {edu.institution}
                                    </p>
                                    <p className="text-gray-500 text-sm">{edu.location}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
