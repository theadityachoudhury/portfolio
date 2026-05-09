"use client";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ExternalLink, Github, ArrowRight, WifiOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/utils/projects";

const typeColors: Record<string, string> = {
    "full-stack": "from-violet-500 to-fuchsia-500",
    "Full-Stack":  "from-violet-500 to-fuchsia-500",
    Backend:      "from-blue-500 to-violet-500",
    backend:      "from-blue-500 to-violet-500",
    Frontend:     "from-fuchsia-500 to-pink-500",
};

export default function ProjectCard({ project }: { project: Project }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useSpring(useTransform(y, [-100, 100], [12, -12]), { stiffness: 200, damping: 30 });
    const rotateY = useSpring(useTransform(x, [-100, 100], [-12, 12]), { stiffness: 200, damping: 30 });

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    const gradientClass = typeColors[project.projectType] ?? "from-violet-500 to-fuchsia-500";

    return (
        <motion.div
            className="perspective-container p-3"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", stiffness: 80, damping: 18 }}
        >
            <motion.div
                className="glass-card rounded-2xl overflow-hidden border border-purple-500/20 h-full flex flex-col cursor-default"
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                whileHover={{
                    borderColor: "rgba(168,85,247,0.5)",
                    boxShadow: "0 20px 60px rgba(168,85,247,0.2)",
                }}
                transition={{ duration: 0.2 }}
            >
                {/* Image */}
                <div className="relative overflow-hidden group h-52">
                    <Image
                        src={project.projectImage}
                        alt={project.projectName}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090009] via-transparent to-transparent opacity-80" />
                    <motion.div
                        className="absolute inset-0 bg-purple-900/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100"
                        transition={{ duration: 0.25 }}
                    >
                        {project.isLive && (
                            <Link href={project.hostedLink} target="_blank" onClick={(e) => e.stopPropagation()}>
                                <motion.div
                                    className="p-3 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white"
                                    whileHover={{ scale: 1.15, backgroundColor: "rgba(168,85,247,0.3)" }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <ExternalLink size={18} />
                                </motion.div>
                            </Link>
                        )}
                        <Link href={project.githubLink} target="_blank" onClick={(e) => e.stopPropagation()}>
                            <motion.div
                                className="p-3 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white"
                                whileHover={{ scale: 1.15, backgroundColor: "rgba(168,85,247,0.3)" }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <Github size={18} />
                            </motion.div>
                        </Link>
                    </motion.div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-grow">
                    <div className="flex items-start justify-between mb-2 gap-2">
                        <span className={`text-xs font-semibold uppercase tracking-wider bg-gradient-to-r ${gradientClass} bg-clip-text text-transparent`}>
                            {project.projectType}
                        </span>
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                            {!project.isLive && (
                                <span className="flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400">
                                    <WifiOff size={9} />
                                    not hosted
                                </span>
                            )}
                            <span className="text-xs text-gray-500">{project.year}</span>
                        </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">{project.projectName}</h3>
                    <p className="text-gray-400 text-sm flex-grow mb-4">{project.description}</p>

                    <div className="flex flex-wrap gap-1 mb-4">
                        {project.techStack.split(", ").map((tech) => (
                            <span
                                key={tech}
                                className="text-xs px-2 py-0.5 rounded-full border border-purple-500/25 text-purple-300 bg-purple-900/15"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <Link href={`/project/${project.id}`}>
                        <motion.div
                            className="flex items-center gap-2 text-sm text-violet-400 font-medium group/link"
                            whileHover={{ x: 4 }}
                            transition={{ duration: 0.15 }}
                        >
                            View Details
                            <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                        </motion.div>
                    </Link>
                </div>
            </motion.div>
        </motion.div>
    );
}
