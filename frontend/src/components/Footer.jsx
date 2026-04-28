import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Mail, Camera, Send, Globe } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 border-t border-gray-800 text-white mt-20">
            <div className="max-w-6xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-1 space-y-4">
                        <div className="flex items-center gap-2 text-blue-500 font-bold text-2xl">
                            <Search size={24} /> <span>FindIt</span>
                        </div>
                        <p className="text-gray-400 text-sm">Helping the world find what they lost, one report at a time.</p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="font-bold">Links</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><Link to="/">Home</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="space-y-4">
                        <h4 className="font-bold">Support</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><Link to="/admin">Admin Panel</Link></li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div className="space-y-4">
                        <h4 className="font-bold">Follow Us</h4>
                        <div className="flex gap-4">
                            <Send size={20} className="text-gray-400 hover:text-white cursor-pointer" />
                            <Camera size={20} className="text-gray-400 hover:text-white cursor-pointer" />
                            <Globe size={20} className="text-gray-400 hover:text-white cursor-pointer" />
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} FindIt. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
