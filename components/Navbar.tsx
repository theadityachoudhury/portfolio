"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import features from "@/config/features";

const allLinks = [
    { label: "Home",   href: "/",                                            external: false, feature: null       },
    { label: "Photos", href: "/photos",                                      external: false, feature: "photos"   },
    { label: "GitHub", href: "https://github.com/theadityachoudhury",        external: true,  feature: null       },
    { label: "Resume", href: "/resume",                                        external: false, feature: null       },
];

const links = allLinks.filter(
    (l) => l.feature === null || features[l.feature as keyof typeof features]
);

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <motion.nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                    scrolled
                        ? "bg-[#090009]/80 backdrop-blur-md border-b border-purple-500/20 shadow-lg shadow-purple-900/10"
                        : "bg-transparent"
                }`}
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.1 }}
            >
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/">
                        <motion.div
                            className="relative"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <span className="text-2xl font-bold tracking-tight gradient-text">
                                aditya
                            </span>
                            <span className="text-2xl font-bold tracking-tight text-white">
                                choudhury
                            </span>
                        </motion.div>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden sm:flex items-center gap-8">
                        {links.map((link, i) => (
                            <motion.div
                                key={link.label}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + i * 0.07 }}
                            >
                                <NavLink href={link.href} external={link.external}>
                                    {link.label}
                                </NavLink>
                            </motion.div>
                        ))}
                    </div>

                    {/* Mobile Hamburger */}
                    <motion.button
                        className="sm:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-purple-500/10 transition-colors"
                        onClick={() => setMenuOpen(!menuOpen)}
                        whileTap={{ scale: 0.9 }}
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            {menuOpen ? (
                                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                                    <X size={22} />
                                </motion.div>
                            ) : (
                                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                                    <Menu size={22} />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.button>
                </div>
            </motion.nav>

            {/* Mobile Dropdown Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className="fixed top-[65px] left-0 right-0 z-40 bg-[#090009]/95 backdrop-blur-md border-b border-purple-500/20 sm:hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        style={{ overflow: "hidden" }}
                    >
                        <div className="flex flex-col px-6 py-4 gap-4">
                            {links.map((link, i) => (
                                <motion.div
                                    key={link.label}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.06 }}
                                >
                                    <NavLink href={link.href} external={link.external} onClick={() => setMenuOpen(false)}>
                                        {link.label}
                                    </NavLink>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

function NavLink({
    href,
    children,
    external,
    onClick,
}: {
    href: string;
    children: React.ReactNode;
    external?: boolean;
    onClick?: () => void;
}) {
    const props = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
        <Link
            href={href}
            {...props}
            onClick={onClick}
            className="group relative text-gray-300 hover:text-white transition-colors duration-200 text-sm font-medium"
        >
            {children}
            <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-300 rounded-full" />
        </Link>
    );
}
