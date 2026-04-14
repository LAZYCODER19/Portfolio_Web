'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
    const heroRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();

        tl.fromTo(
            textRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1, ease: "power4.out", delay: 0.5 }
        );

        tl.fromTo(
            ".hero-subtitle",
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 1, ease: "power3.out" },
            "-=0.5"
        );

        tl.fromTo(
            ".cta-btn",
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" },
            "-=0.2"
        );
    }, []);

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0a0a0a] to-black">
            {/* Background Glow */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] opacity-50 animate-pulse"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] opacity-50 animate-pulse delay-75"></div>

            <div className="container mx-auto px-6 text-center z-10" ref={heroRef}>
                <p className="hero-subtitle text-blue-400 font-medium tracking-wide mb-4 text-lg">
                    Hello, I&apos;m
                </p>
                <h1 ref={textRef} className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                    <span className="text-white">Dip </span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
                        Ghosal
                    </span>
                </h1>
                <p className="hero-subtitle text-gray-400 text-xl md:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed">
                    Motivated <span className="text-gray-200">Full Stack Engineer</span> transforming ideas into scalable web applications.
                    Specialized in React, Next.js, and Node.js.
                </p>

                <div className="flex flex-col md:flex-row gap-4 justify-center items-center cta-btn">
                    <Link
                        href="#projects"
                        className="px-8 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]"
                    >
                        View Work
                    </Link>
                    <Link
                        href="#contact"
                        className="px-8 py-3 rounded-full border border-gray-700 text-gray-300 font-semibold hover:bg-gray-800 transition-all hover:text-white"
                    >
                        Contact Me
                    </Link>
                </div>
            </div>

            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-500">
                <ArrowDown size={24} />
            </div>
        </section>
    );
}
