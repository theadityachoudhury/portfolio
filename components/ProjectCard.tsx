"use client";
import { ExternalLink, Github, Calendar, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from 'react';

export default function ProjectCard({ project }: {
    project: {
        projectImage: string,
        projectName: string,
        projectType: string,
        techStack: string,
        year: number,
        description: string,
        githubLink: string,
        hostedLink: string
    }
}) {
    const stackChips = project.techStack.split(',').map(s => s.trim()).slice(0, 5);
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const el = ref.current; 
        if (!el) return;
        const obs = new IntersectionObserver(([entry]) => { 
            if (entry.isIntersecting) { 
                setVisible(true); 
                obs.disconnect(); 
            } 
        }, { threshold: 0.1 });
        obs.observe(el); 
        return () => obs.disconnect();
    }, []);

    return (
        <div 
            className="group p-4" 
            ref={ref}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className={`card h-full flex flex-col overflow-hidden transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
                {/* Image section */}
                <div className="relative w-full aspect-video overflow-hidden rounded-t-2xl">
                    <Image 
                        src={project.projectImage} 
                        alt={project.projectName} 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                    />
                    
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                    
                    {/* Floating badges */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                        <div className="px-3 py-1 text-xs font-medium uppercase tracking-wider bg-black/60 backdrop-blur-md rounded-full border border-white/20 text-white">
                            {project.projectType}
                        </div>
                        <div className="px-3 py-1 text-xs font-medium bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white flex items-center gap-1">
                            <Calendar size={12} />
                            {project.year}
                        </div>
                    </div>
                    
                    {/* Quick action buttons - only visible on hover */}
                    <div className={`absolute top-4 left-4 flex gap-2 transition-all duration-300 ${
                        isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                    }`}>
                        {project.githubLink && (
                            <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors duration-300"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <Github size={16} />
                            </a>
                        )}
                        {project.hostedLink && project.hostedLink !== '#' && (
                            <a
                                href={project.hostedLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors duration-300"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <ExternalLink size={16} />
                            </a>
                        )}
                    </div>
                </div>

                {/* Content section */}
                <div className="flex-1 flex flex-col p-6 space-y-4">
                    {/* Title */}
                    <div className="space-y-2">
                        <h3 className="text-xl lg:text-2xl font-bold leading-tight group-hover:gradient-text-primary transition-all duration-300">
                            {project.projectName}
                        </h3>
                        <p className="text-[var(--color-text-dim)] text-sm leading-relaxed line-clamp-3">
                            {project.description}
                        </p>
                    </div>

                    {/* Tech stack chips */}
                    <div className="flex flex-wrap gap-2">
                        {stackChips.map((chip, i) => (
                            <span 
                                key={i} 
                                className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-[var(--color-surface)]/80 border border-[var(--color-border)]/50 group-hover:border-[var(--color-accent)]/60 group-hover:bg-[var(--color-accent)]/10 transition-all duration-300"
                            >
                                <Zap size={10} className="text-[var(--color-accent)]" />
                                {chip}
                            </span>
                        ))}
                    </div>

                    {/* Footer actions */}
                    <div className="flex items-center justify-between pt-4 mt-auto border-t border-[var(--color-border)]/30">
                        <div className="flex items-center gap-4 text-xs text-[var(--color-text-dim)]">
                            <span className="flex items-center gap-1">
                                <Calendar size={12} />
                                {project.year}
                            </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                            {project.githubLink && (
                                <a
                                    href={project.githubLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-lg text-[var(--color-text-dim)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface)] transition-all duration-300"
                                >
                                    <Github size={16} />
                                </a>
                            )}
                            {project.hostedLink && project.hostedLink !== '#' && (
                                <a
                                    href={project.hostedLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-lg text-[var(--color-text-dim)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-all duration-300"
                                >
                                    <ExternalLink size={16} />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}