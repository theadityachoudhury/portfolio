"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function TechStackCard(
    { categoryName, categoryData }: {
        categoryName: string,
        categoryData: {
            name: string,
            icon: string
        }[]
    }
) {
    const [visible, setVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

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
            ref={ref}
            className={`transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
            <div className="mb-8">
                {/* Category header */}
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
                    <h3 className="text-2xl font-bold gradient-text-primary">{categoryName}</h3>
                    <div className="flex-1 h-px bg-gradient-to-r from-[var(--color-accent)]/50 to-transparent"></div>
                    <span className="text-sm text-[var(--color-text-dim)] bg-[var(--color-surface)]/50 px-3 py-1 rounded-full border border-[var(--color-border)]/30">
                        {categoryData.length} skills
                    </span>
                </div>

                {/* Skills grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {categoryData.map((skill, index) => (
                        <div 
                            key={index} 
                            className="group card p-4 flex flex-col items-center text-center space-y-3 hover:scale-105 transition-all duration-300"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            {/* Skill icon */}
                            <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-surface)] to-[var(--color-bg-alt)] p-2 group-hover:shadow-lg group-hover:shadow-[var(--color-accent)]/20 transition-all duration-300">
                                <Image 
                                    src={skill.icon} 
                                    alt={skill.name} 
                                    width={32} 
                                    height={32}
                                    className="w-full h-full object-contain filter group-hover:brightness-110 transition-all duration-300"
                                />
                                {/* Glow effect on hover */}
                                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                            
                            {/* Skill name */}
                            <div className="space-y-1">
                                <h4 className="font-medium text-sm lg:text-base text-[var(--color-text)] group-hover:gradient-text-primary transition-all duration-300">
                                    {skill.name}
                                </h4>
                                {/* Optional: Add proficiency indicator */}
                                <div className="flex justify-center">
                                    <div className="w-8 h-1 bg-[var(--color-border)] rounded-full overflow-hidden">
                                        <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform scale-x-75 group-hover:scale-x-100 transition-transform duration-500"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
