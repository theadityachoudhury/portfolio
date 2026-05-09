"use client";
import { motion } from "framer-motion";
import { Download, Share2, Mail, Github, Globe, MapPin, Check, Briefcase, GraduationCap, Code2, FolderGit2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";

const resume = {
    name: "Aditya Choudhury",
    title: "Software Developer",
    location: "India",
    email: "aditya@adityachoudhury.com",
    github: "github.com/theadityachoudhury",
    website: "adityachoudhury.com",
    summary:
        "Full-stack software developer with hands-on experience building real-time web applications, REST APIs, and cloud-deployed systems. Currently working as a Junior Software Developer at EPAM Systems. Passionate about clean architecture, developer tooling, and photography.",
    experience: [
        {
            title: "Junior Software Developer",
            company: "EPAM Systems",
            period: "Jan 2026 – Present",
            type: "Full-time",
            points: [
                "Working as a full-time software developer on enterprise-grade projects.",
                "Contributing to full-stack feature development and code reviews.",
            ],
        },
        {
            title: "Software Developer Intern",
            company: "EPAM Systems",
            period: "Jan 2025 – Jun 2025",
            type: "Internship",
            points: [
                "Developed and maintained features across frontend and backend systems.",
                "Collaborated with cross-functional teams in an agile environment.",
            ],
        },
        {
            title: "Software Developer Apprentice",
            company: "EPAM Systems",
            period: "Sep 2024 – Dec 2024",
            type: "Apprenticeship",
            points: [
                "Completed structured apprenticeship program covering industry-standard engineering practices.",
                "Built projects and participated in code reviews and mentorship sessions.",
            ],
        },
        {
            title: "Software Developer Intern",
            company: "Celebal Technologies",
            period: "Summer 2024",
            type: "Internship",
            points: [
                "Built full-stack web applications using React, Node.js, and MongoDB.",
                "Worked on real-time systems and AWS-deployed backend services.",
            ],
        },
    ],
    education: [
        {
            degree: "B.Tech — Computer Science & Engineering",
            institution: "KIIT University",
            period: "2021 – Aug 2025",
            detail: "Focused on algorithms, data structures, web technologies, and distributed systems.",
        },
    ],
    skills: {
        Languages:  ["JavaScript", "TypeScript", "Python", "Java", "C", "C++", "PHP"],
        Frontend:   ["React", "Next.js", "Tailwind CSS", "Bootstrap"],
        Backend:    ["Node.js", "Express.js"],
        Databases:  ["MongoDB", "MySQL"],
        Cloud:      ["AWS"],
        Tools:      ["Git", "Docker"],
    },
    projects: [
        {
            name: "CodeSync",
            stack: "React · Express · MongoDB · AWS · WebSockets",
            desc: "Real-time collaborative code editor with chat, file management, and secure authentication.",
            link: "https://github.com/theadityachoudhury/realtime-code-editor",
        },
        {
            name: "Evently",
            stack: "React · Express · MongoDB · AWS",
            desc: "Full-stack event management platform with RSVP tracking and photo sharing.",
            link: "https://github.com/theadityachoudhury/Event-Manager-Backend",
        },
        {
            name: "PiceWise — Price Tracker",
            stack: "Next.js · MongoDB",
            desc: "Tracks product prices and sends email alerts when prices drop.",
            link: "https://github.com/theadityachoudhury/price-tracker",
        },
        {
            name: "URL Shortener",
            stack: "Next.js · MongoDB · Vercel",
            desc: "Fast URL shortener with click analytics and custom slugs.",
            link: "https://github.com/theadityachoudhury/url-shortner",
        },
    ],
};

const sectionVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { type: "spring" as const, stiffness: 80, damping: 18, delay: i * 0.08 },
    }),
};

function SectionHeader({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
    return (
        <div className="flex items-center gap-3 mb-5">
            <div className="p-1.5 rounded-lg bg-violet-500/15 border border-violet-500/25">
                <Icon size={14} className="text-violet-400" />
            </div>
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-violet-400">{label}</h2>
            <div className="flex-grow h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
        </div>
    );
}

export default function ResumePage() {
    const [copied, setCopied]       = useState(false);
    const [downloading, setDownloading] = useState(false);
    const resumeRef = useRef<HTMLDivElement>(null);

    async function handleShare() {
        const url = window.location.origin + "/resume";
        if (navigator.share) {
            await navigator.share({ title: "Aditya Choudhury — Resume", url });
        } else {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    }

    async function handleDownload() {
        if (!resumeRef.current || downloading) return;
        setDownloading(true);
        try {
            const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
                import("html2canvas"),
                import("jspdf"),
            ]);

            const canvas = await html2canvas(resumeRef.current, {
                scale: 2,
                backgroundColor: "#090009",
                useCORS: true,
                logging: false,
                onclone: (doc) => {
                    doc.querySelectorAll<HTMLElement>("*").forEach((el) => {
                        const s = el.style as CSSStyleDeclaration & Record<string, string>;
                        // Remove backdrop-filter — html2canvas doesn't support it
                        if (s.backdropFilter) {
                            s.backdropFilter = "none";
                            s["-webkit-backdrop-filter"] = "none";
                            if (!s.backgroundColor || s.backgroundColor === "") {
                                s.backgroundColor = "rgba(168,85,247,0.06)";
                            }
                        }
                    });
                    // Trim bottom padding on the captured root so canvas height = content height
                    const root = doc.querySelector<HTMLElement>("[data-resume-root]");
                    if (root) root.style.paddingBottom = "32px";
                },
            });

            const pdf  = new jsPDF("p", "mm", "a4");
            const pdfW = pdf.internal.pageSize.getWidth();   // 210 mm
            const pdfH = pdf.internal.pageSize.getHeight();  // 297 mm

            // Natural height if the image is scaled to fill the full PDF width
            const naturalH = (canvas.height * pdfW) / canvas.width;
            const imgData  = canvas.toDataURL("image/png");

            if (naturalH <= pdfH * 1.15) {
                // Close to one page — scale to fit exactly, no splits or white gaps
                const scale   = pdfH / naturalH;
                const fittedW = pdfW * scale;
                const fittedH = pdfH;
                const xOff    = (pdfW - fittedW) / 2;
                pdf.addImage(imgData, "PNG", xOff, 0, fittedW, fittedH);
            } else {
                // Genuine multi-page — slice the image into A4-height strips
                const totalPages = Math.ceil(naturalH / pdfH);
                for (let p = 0; p < totalPages; p++) {
                    if (p > 0) pdf.addPage();
                    pdf.addImage(imgData, "PNG", 0, -(p * pdfH), pdfW, naturalH);
                }
            }

            pdf.save("Aditya_Narayana_Choudhury_Resume.pdf");
        } finally {
            setDownloading(false);
        }
    }

    return (
        <div className="min-h-screen grid-bg" style={{ backgroundColor: "#090009" }}>
            {/* Orbs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="orb-1 absolute w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-3xl" style={{ top: "-10%", left: "-10%" }} />
                <div className="orb-2 absolute w-[400px] h-[400px] rounded-full bg-fuchsia-500/8 blur-3xl" style={{ bottom: "0%", right: "-5%" }} />
            </div>

            {/* Sticky action bar */}
            <motion.div
                className="sticky top-0 z-50 bg-[#090009]/80 backdrop-blur-md border-b border-purple-500/20"
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
            >
                <div className="max-w-4xl mx-auto px-6 py-3 flex items-center justify-between">
                    <Link href="/" className="text-sm text-gray-400 hover:text-violet-400 transition-colors">
                        ← adityachoudhury
                    </Link>
                    <div className="flex items-center gap-2">
                        <motion.button
                            onClick={handleShare}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card border border-purple-500/30 text-gray-200 text-sm font-medium"
                            whileHover={{ scale: 1.04, borderColor: "rgba(168,85,247,0.5)" }}
                            whileTap={{ scale: 0.96 }}
                        >
                            {copied ? <Check size={14} className="text-green-400" /> : <Share2 size={14} />}
                            {copied ? "Copied!" : "Share"}
                        </motion.button>
                        <motion.button
                            onClick={handleDownload}
                            disabled={downloading}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-medium shadow-lg shadow-violet-900/30 disabled:opacity-70 disabled:cursor-not-allowed"
                            whileHover={downloading ? {} : { scale: 1.04, boxShadow: "0 0 20px rgba(168,85,247,0.4)" }}
                            whileTap={downloading ? {} : { scale: 0.96 }}
                        >
                            {downloading
                                ? <><Loader2 size={14} className="animate-spin" /> Generating…</>
                                : <><Download size={14} /> Download PDF</>
                            }
                        </motion.button>
                    </div>
                </div>
            </motion.div>

            {/* Resume document */}
            <div ref={resumeRef} data-resume-root className="relative z-10 max-w-4xl mx-auto px-6 py-12 pb-24">

                {/* Header */}
                <motion.div
                    className="mb-10"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 80, damping: 18 }}
                >
                    <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-2">{resume.name}</h1>
                    <p className="text-xl text-gray-300 mb-5">{resume.title}</p>
                    <div className="flex flex-wrap gap-3">
                        {[
                            { icon: Mail,    label: resume.email,   href: `mailto:${resume.email}` },
                            { icon: Github,  label: resume.github,  href: `https://${resume.github}` },
                            { icon: Globe,   label: resume.website, href: `https://${resume.website}` },
                            { icon: MapPin,  label: resume.location, href: null },
                        ].map(({ icon: Icon, label, href }) => (
                            <div key={label}>
                                {href ? (
                                    <a href={href} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-violet-400 transition-colors glass-card px-3 py-1.5 rounded-full border border-purple-500/20">
                                        <Icon size={12} className="text-violet-400" />
                                        {label}
                                    </a>
                                ) : (
                                    <span className="flex items-center gap-1.5 text-sm text-gray-400 glass-card px-3 py-1.5 rounded-full border border-purple-500/20">
                                        <Icon size={12} className="text-violet-400" />
                                        {label}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Summary */}
                <motion.div custom={1} variants={sectionVariants} initial="hidden" animate="visible" className="mb-10">
                    <p className="text-gray-300 text-base leading-relaxed border-l-2 border-violet-500/50 pl-4">
                        {resume.summary}
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-[1fr_280px] gap-10 items-start">

                    {/* Left column */}
                    <div className="space-y-10">

                        {/* Experience */}
                        <motion.div custom={2} variants={sectionVariants} initial="hidden" animate="visible">
                            <SectionHeader icon={Briefcase} label="Experience" />
                            <div className="space-y-5">
                                {resume.experience.map((exp, i) => (
                                    <motion.div
                                        key={i}
                                        className="glass-card rounded-2xl p-5 border border-purple-500/15"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.25 + i * 0.07, type: "spring", stiffness: 100 }}
                                        whileHover={{ borderColor: "rgba(168,85,247,0.35)", boxShadow: "0 0 20px rgba(168,85,247,0.08)" }}
                                    >
                                        <div className="flex items-start justify-between gap-2 mb-1">
                                            <div>
                                                <h3 className="font-semibold text-white text-sm">{exp.title}</h3>
                                                <p className="text-violet-400 text-sm">{exp.company}</p>
                                            </div>
                                            <div className="text-right flex-shrink-0">
                                                <p className="text-xs text-gray-500 bg-purple-900/30 px-2 py-0.5 rounded-full whitespace-nowrap">{exp.period}</p>
                                                <p className="text-xs text-gray-600 mt-1">{exp.type}</p>
                                            </div>
                                        </div>
                                        <ul className="mt-2 space-y-1">
                                            {exp.points.map((pt, j) => (
                                                <li key={j} className="flex items-start gap-2 text-xs text-gray-400">
                                                    <span className="mt-1.5 w-1 h-1 rounded-full bg-fuchsia-500 flex-shrink-0" />
                                                    {pt}
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Projects */}
                        <motion.div custom={3} variants={sectionVariants} initial="hidden" animate="visible">
                            <SectionHeader icon={FolderGit2} label="Projects" />
                            <div className="space-y-4">
                                {resume.projects.map((proj, i) => (
                                    <motion.a
                                        key={i}
                                        href={proj.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block glass-card rounded-xl p-4 border border-purple-500/15 cursor-pointer"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 + i * 0.07, type: "spring", stiffness: 100 }}
                                        whileHover={{ borderColor: "rgba(168,85,247,0.35)", x: 4 }}
                                    >
                                        <div className="flex items-center justify-between mb-1">
                                            <h3 className="font-semibold text-white text-sm">{proj.name}</h3>
                                            <span className="text-[10px] text-gray-500">{proj.stack}</span>
                                        </div>
                                        <p className="text-xs text-gray-400">{proj.desc}</p>
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right column */}
                    <div className="space-y-10">

                        {/* Education */}
                        <motion.div custom={4} variants={sectionVariants} initial="hidden" animate="visible">
                            <SectionHeader icon={GraduationCap} label="Education" />
                            <div className="space-y-4">
                                {resume.education.map((edu, i) => (
                                    <div key={i} className="glass-card rounded-xl p-4 border border-purple-500/15">
                                        <p className="font-semibold text-white text-sm">{edu.degree}</p>
                                        <p className="text-violet-400 text-sm mt-0.5">{edu.institution}</p>
                                        <p className="text-xs text-gray-500 mt-1">{edu.period}</p>
                                        <p className="text-xs text-gray-400 mt-2">{edu.detail}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Skills */}
                        <motion.div custom={5} variants={sectionVariants} initial="hidden" animate="visible">
                            <SectionHeader icon={Code2} label="Skills" />
                            <div className="space-y-4">
                                {Object.entries(resume.skills).map(([cat, items]) => (
                                    <div key={cat}>
                                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">{cat}</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {items.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="text-xs px-2 py-0.5 rounded-full border border-purple-500/25 text-purple-300 bg-purple-900/15"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
