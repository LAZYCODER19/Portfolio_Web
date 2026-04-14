'use client';

import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';
import Link from 'next/link';

export default function Contact() {
    return (
        <section id="contact" className="py-20 bg-[#0a0a0a]">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-white">
                    Get In <span className="text-blue-500">Touch</span>
                </h2>

                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
                    <a href="mailto:dipghosal2002@gmail.com" className="glass p-6 rounded-xl hover:bg-white/5 transition-all group">
                        <div className="w-12 h-12 mx-auto bg-blue-500/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Mail className="text-blue-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                        <p className="text-gray-400 text-sm">dipghosal2002@gmail.com</p>
                    </a>

                    <a href="tel:+919903833496" className="glass p-6 rounded-xl hover:bg-white/5 transition-all group">
                        <div className="w-12 h-12 mx-auto bg-green-500/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Phone className="text-green-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">Phone</h3>
                        <p className="text-gray-400 text-sm">+91 9903833496</p>
                    </a>

                    <div className="glass p-6 rounded-xl hover:bg-white/5 transition-all group cursor-default">
                        <div className="w-12 h-12 mx-auto bg-purple-500/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <MapPin className="text-purple-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">Location</h3>
                        <p className="text-gray-400 text-sm">Kolkata, India</p>
                    </div>
                </div>

                <div className="flex justify-center gap-6">
                    <Link href="https://linkedin.com/in/dip-ghosal-9b80ab315" className="text-gray-400 hover:text-blue-500 transition-colors">
                        <Linkedin size={32} />
                    </Link>
                    <Link href="https://github.com/LAZYCODER19" className="text-gray-400 hover:text-white transition-colors">
                        <Github size={32} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
