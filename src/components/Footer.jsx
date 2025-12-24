import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Send } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 font-sans">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Column 1: Brand & About */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                            Inavsys
                        </h2>
                        <p className="text-slate-400 leading-relaxed">
                            Empowering businesses with next-generation IT solutions. We transform complex challenges into digital opportunities.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-400 hover:text-white transition-all duration-300">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-all duration-300">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all duration-300">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Company</h3>
                        <ul className="space-y-4">
                            <li><a href="#about" className="hover:text-blue-400 transition-colors">About Us</a></li>
                            <li><a href="#services" className="hover:text-blue-400 transition-colors">Our Services</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Case Studies</a></li>
                            <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Services */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Services</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="hover:text-purple-400 transition-colors">Cloud Solutions</a></li>
                            <li><a href="#" className="hover:text-purple-400 transition-colors">Cybersecurity</a></li>
                            <li><a href="#" className="hover:text-purple-400 transition-colors">Software Development</a></li>
                            <li><a href="#" className="hover:text-purple-400 transition-colors">IT Consulting</a></li>
                            <li><a href="#" className="hover:text-purple-400 transition-colors">Data Analytics</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter & Contact */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Stay Updated</h3>
                        <p className="text-slate-400 mb-4">
                            Subscribe to our newsletter for the latest tech trends and regular updates.
                        </p>
                        <div className="relative mb-8">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:border-blue-500 text-white transition-colors"
                            />
                            <button className="absolute right-2 top-2 p-1.5 bg-blue-600 rounded-md text-white hover:bg-blue-700 transition-colors">
                                <Send size={18} />
                            </button>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-slate-400 group">
                                <Mail size={18} className="group-hover:text-blue-400 transition-colors" />
                                <span>contact@inavsys.com</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-400 group">
                                <Phone size={18} className="group-hover:text-blue-400 transition-colors" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-800 bg-slate-950/50">
                <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-500">
                        &copy; {new Date().getFullYear()} Inavsys IT Consultants. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-sm text-slate-500">
                        <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-slate-300 transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
