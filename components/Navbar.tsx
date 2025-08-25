"use client";
import { Menu, X, Github, FileText, Home } from "lucide-react";
import { useState, useEffect } from "react";
import ThemeToggle from "@/app/theme-toggle";

export default function Navbar() {
    const [showMenu, setShowMenu] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { label: 'Home', href: '/', icon: Home },
        { label: 'GitHub', href: 'https://github.com/theadityachoudhury', icon: Github, external: true },
        { label: 'Resume', href: '/resume/Aditya_Narayana_Choudhury.pdf', icon: FileText, external: true },
    ];

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                scrolled 
                    ? 'bg-[var(--color-surface)]/80 backdrop-blur-lg border-b border-[var(--color-border)]/50 shadow-lg' 
                    : 'bg-transparent'
            }`}>
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex justify-between items-center py-6">
                        {/* Logo */}
                        <div className="flex items-center">
                            <h1 className="text-2xl lg:text-3xl font-bold gradient-text-primary tracking-tight">
                                adityachoudhury
                            </h1>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        target={item.external ? "_blank" : undefined}
                                        rel={item.external ? "noopener noreferrer" : undefined}
                                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-[var(--color-text-dim)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface)] transition-all duration-300 group"
                                    >
                                        <Icon size={18} className="group-hover:scale-110 transition-transform duration-300" />
                                        <span className="font-medium">{item.label}</span>
                                    </a>
                                );
                            })}
                            <ThemeToggle />
                        </div>

                        {/* Mobile menu button */}
                        <button
                            className="md:hidden p-2 rounded-lg hover:bg-[var(--color-surface)] transition-colors duration-300"
                            onClick={() => setShowMenu(!showMenu)}
                            aria-label="Toggle menu"
                        >
                            {showMenu ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Navigation Menu */}
            <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
                showMenu ? 'visible opacity-100' : 'invisible opacity-0'
            }`}>
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowMenu(false)} />
                <div className={`absolute top-0 right-0 h-full w-80 max-w-sm bg-[var(--color-surface)] border-l border-[var(--color-border)] shadow-2xl transform transition-transform duration-300 ${
                    showMenu ? 'translate-x-0' : 'translate-x-full'
                }`}>
                    <div className="flex flex-col h-full">
                        <div className="flex justify-between items-center p-6 border-b border-[var(--color-border)]">
                            <h2 className="text-xl font-semibold gradient-text-primary">Menu</h2>
                            <button
                                onClick={() => setShowMenu(false)}
                                className="p-2 rounded-lg hover:bg-[var(--color-bg-alt)] transition-colors duration-300"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        
                        <div className="flex-1 px-6 py-8">
                            <div className="space-y-4">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <a
                                            key={item.label}
                                            href={item.href}
                                            target={item.external ? "_blank" : undefined}
                                            rel={item.external ? "noopener noreferrer" : undefined}
                                            className="flex items-center gap-4 p-3 rounded-lg text-[var(--color-text-dim)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg-alt)] transition-all duration-300 group"
                                            onClick={() => setShowMenu(false)}
                                        >
                                            <Icon size={20} className="group-hover:scale-110 transition-transform duration-300" />
                                            <span className="font-medium">{item.label}</span>
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                        
                        <div className="p-6 border-t border-[var(--color-border)]">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-[var(--color-text-dim)]">Theme</span>
                                <ThemeToggle />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Spacer to prevent content from going under fixed navbar */}
            <div className="h-20"></div>
        </>
    );
}
