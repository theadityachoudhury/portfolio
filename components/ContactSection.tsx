"use client";
import { motion } from "framer-motion";
import { Mail, Github, Instagram, FileText, ExternalLink } from "lucide-react";
import Link from "next/link";
import SectionName from "./SectionName";

const contacts = [
    {
        label: "Email",
        value: "aditya@adityachoudhury.com",
        href: "mailto:aditya@adityachoudhury.com",
        icon: Mail,
        color: "from-violet-500 to-fuchsia-500",
        glow: "rgba(168,85,247,0.35)",
    },
    {
        label: "GitHub",
        value: "theadityachoudhury",
        href: "https://github.com/theadityachoudhury",
        icon: Github,
        color: "from-gray-400 to-gray-200",
        glow: "rgba(200,200,200,0.15)",
    },
    {
        label: "Instagram",
        value: "@the_aditya27",
        href: "https://instagram.com/the_aditya27",
        icon: Instagram,
        color: "from-fuchsia-500 to-pink-500",
        glow: "rgba(236,72,153,0.35)",
    },
    {
        label: "Resume",
        value: "Download PDF",
        href: "/resume/Aditya_Narayana_Choudhury.pdf",
        icon: FileText,
        color: "from-purple-400 to-violet-400",
        glow: "rgba(124,58,237,0.3)",
        download: true,
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: "spring" as const,
            stiffness: 120,
            damping: 18,
            delay: i * 0.1,
        },
    }),
};

export default function ContactSection() {
    return (
        <section className="container px-5 lg:px-48 mb-24 lg:mx-auto">
            <SectionName name="Get In Touch" side="left" />

            <motion.p
                className="text-gray-400 text-center text-lg mb-12 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
            >
                Open to internships, freelance projects, and collaborations.
                <br />
                Hit me up via any of the channels below.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {contacts.map((c, i) => {
                    const Icon = c.icon;
                    return (
                        <motion.div
                            key={c.label}
                            custom={i}
                            variants={cardVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-40px" }}
                        >
                            <Link
                                href={c.href}
                                target={c.download ? "_blank" : "_blank"}
                                rel="noopener noreferrer"
                            >
                                <motion.div
                                    className="glass-card rounded-2xl p-6 border border-purple-500/20 flex flex-col items-center gap-3 text-center cursor-pointer"
                                    whileHover={{
                                        scale: 1.05,
                                        borderColor: "rgba(168,85,247,0.5)",
                                        boxShadow: `0 10px 40px ${c.glow}`,
                                    }}
                                    whileTap={{ scale: 0.97 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <motion.div
                                        className={`p-4 rounded-2xl bg-gradient-to-br ${c.color} bg-opacity-10`}
                                        style={{ background: `linear-gradient(135deg, ${c.glow}, transparent)`, border: `1px solid ${c.glow}` }}
                                        whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.4 } }}
                                    >
                                        <Icon size={24} className="text-white" />
                                    </motion.div>
                                    <div>
                                        <p className={`font-bold text-sm bg-gradient-to-r ${c.color} bg-clip-text text-transparent mb-0.5`}>
                                            {c.label}
                                        </p>
                                        <p className="text-gray-400 text-xs flex items-center justify-center gap-1">
                                            {c.value}
                                            <ExternalLink size={10} />
                                        </p>
                                    </div>
                                </motion.div>
                            </Link>
                        </motion.div>
                    );
                })}
            </div>

            {/* Footer */}
            <motion.p
                className="text-center text-gray-600 text-sm mt-16"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
            >
                Built with Next.js + Framer Motion ·{" "}
                <span className="gradient-text font-medium">Aditya Choudhury</span> © {new Date().getFullYear()}
            </motion.p>
        </section>
    );
}
