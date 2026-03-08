import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { FaXTwitter, FaInstagram } from 'react-icons/fa6';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center">
                    <div className="mb-6">
                        <a href="#" className="text-2xl font-black text-slate-900 tracking-tighter">
                            MR<span className="text-slate-400">.</span>
                        </a>
                    </div>

                    <div className="flex space-x-6 mb-8">
                        <a href="https://github.com/MohammedRizwan2" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
                            <FaGithub size={24} />
                        </a>
                        <a href="https://www.linkedin.com/in/mohammed-rizwan-a644b2266/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
                            <FaLinkedin size={24} />
                        </a>
                        <a href="https://x.com/MohammedRi68986" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
                            <FaXTwitter size={24} />
                        </a>
                        <a href="https://www.instagram.com/_mohammed._.rizwan/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
                            <FaInstagram size={24} />
                        </a>
                        <a href="mailto:mohammedrizwanta65@gmail.com" className="text-slate-400 hover:text-slate-900 transition-colors">
                            <FaEnvelope size={24} />
                        </a>
                    </div>

                    <p className="text-slate-500 text-sm font-medium">
                        &copy; {new Date().getFullYear()} Mohammed Rizwan. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
