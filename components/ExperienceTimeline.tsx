"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionName from "./SectionName";

const experiences = [
    {
        type: "work",
        title: "Junior Software Developer",
        organization: "EPAM Systems",
        period: "Jan 2026 – Present",
        description: "Working as a full-time Junior Software Developer, building and maintaining enterprise-grade software solutions.",
        tags: ["Full-Time", "Software Development"],
        color: "from-violet-500 to-fuchsia-500",
    },
    {
        type: "education",
        title: "B.Tech in Computer Science",
        organization: "KIIT University",
        period: "2021 – Aug 2025",
        description: "Bachelor's degree in Computer Science & Engineering. Focused on algorithms, data structures, web technologies, and distributed systems.",
        tags: ["DSA", "Web Dev", "Distributed Systems"],
        color: "from-purple-500 to-violet-500",
    },
    {
        type: "internship",
        title: "Software Developer Intern",
        organization: "EPAM Systems",
        period: "Jan 2025 – Jun 2025",
        description: "Full internship at EPAM Systems, working on real-world software projects as part of the engineering team.",
        tags: ["Internship", "Software Development"],
        color: "from-fuchsia-500 to-pink-500",
    },
    {
        type: "apprenticeship",
        title: "Software Developer Apprentice",
        organization: "EPAM Systems",
        period: "Sep 2024 – Dec 2024",
        description: "Apprenticeship program at EPAM Systems, learning industry practices and contributing to software engineering projects.",
        tags: ["Apprenticeship", "EPAM"],
        color: "from-blue-500 to-violet-500",
    },
    {
        type: "internship",
        title: "Software Developer Intern",
        organization: "Celebal Technologies",
        period: "Summer 2024",
        description: "Developed full-stack web applications using React, Node.js, and cloud infrastructure. Worked on real-time systems and scalable backend APIs.",
        tags: ["React", "Node.js", "AWS", "MongoDB"],
        color: "from-indigo-500 to-purple-500",
    },
];

interface TimelineItem {
    type: string;
    title: string;
    organization: string;
    period: string;
    description: string;
    tags: string[];
    color: string;
}

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });
    const isLeft = index % 2 === 0;

    return (
        <div ref={ref} className="relative flex items-center justify-center mb-12">
            {/* Center line dot */}
            <motion.div
                className={`absolute z-10 w-4 h-4 rounded-full bg-gradient-to-br ${item.color} shadow-lg`}
                style={{ boxShadow: "0 0 20px rgba(168,85,247,0.6)" }}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            />

            {/* Card */}
            <motion.div
                className={`w-full md:w-[45%] ${isLeft ? "md:mr-auto md:pr-10" : "md:ml-auto md:pl-10"}`}
                initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -60 : 60 }}
                transition={{ type: "spring", stiffness: 80, damping: 18, delay: 0.1 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            >
                <div className="glass-card glass-card-hover rounded-2xl p-5 border border-purple-500/20 cursor-default">
                    <div className="flex items-start justify-between mb-2">
                        <div>
                            <span className={`text-xs font-semibold uppercase tracking-wider bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                                {item.type}
                            </span>
                            <h3 className="text-lg font-bold text-white mt-0.5">{item.title}</h3>
                            <p className="text-violet-300 text-sm font-medium">{item.organization}</p>
                        </div>
                        <span className="text-xs text-gray-500 bg-purple-900/30 px-2 py-1 rounded-full whitespace-nowrap ml-2">
                            {item.period}
                        </span>
                    </div>
                    <p className="text-gray-400 text-sm mb-3">{item.description}</p>
                    <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                            <span
                                key={tag}
                                className="text-xs px-2 py-0.5 rounded-full border border-purple-500/30 text-purple-300 bg-purple-900/20"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

export default function ExperienceTimeline() {
    return (
        <section className="container px-5 lg:px-48 mb-20 lg:mx-auto">
            <SectionName name="Experience" side="right" />
            <div className="relative">
                {/* Vertical line */}
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-violet-500/0 via-violet-500/40 to-violet-500/0" />

                {experiences.map((item, i) => (
                    <TimelineCard key={i} item={item} index={i} />
                ))}
            </div>
        </section>
    );
}
