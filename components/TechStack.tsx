import React from "react";
import SectionName from "./SectionName";
import TechStackCard from "./TechStackCard";
import prisma from "@/lib/prisma";
import { Cpu, Database, Globe, Palette } from "lucide-react";

export default async function TechStack() {
    const categories = await prisma.techCategory.findMany({ 
        orderBy: { order: 'asc' },
        include: { skills: true }
    });

    const categoryIcons: Record<string, any> = {
        "Frontend": Globe,
        "Backend": Database,
        "Database": Database,
        "DevOps": Cpu,
        "Design": Palette,
        "Languages": Cpu,
        "Tools": Cpu,
        "Frameworks": Globe,
        "Libraries": Globe,
    };

    return (
        <section className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
            {/* Section header */}
            <div className="mb-16">
                <SectionName name="Tech Stack" side="left" />
                <p className="text-[var(--color-text-dim)] text-lg leading-relaxed max-w-3xl">
                    Technologies and tools I use to bring ideas to life. Always learning and adapting to the latest innovations in tech.
                </p>
            </div>

            {/* Tech categories */}
            <div className="space-y-8">
                {categories.map((category, index) => {
                    const IconComponent = categoryIcons[category.name] || Cpu;
                    return (
                        <div 
                            key={category.id}
                            className="fade-in-up"
                            style={{ animationDelay: `${index * 150}ms` }}
                        >
                            <TechStackCard 
                                categoryName={category.name} 
                                categoryData={category.skills.map(s => ({ 
                                    name: s.name, 
                                    icon: s.icon 
                                }))}
                            />
                        </div>
                    );
                })}
            </div>

            {/* Skills summary */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
                {categories.slice(0, 4).map((category, index) => (
                    <div 
                        key={category.id}
                        className="text-center p-6 rounded-xl bg-gradient-to-br from-[var(--color-surface)]/50 to-[var(--color-surface)]/20 border border-[var(--color-border)]/30 backdrop-blur-sm hover:border-[var(--color-accent)]/50 transition-all duration-300"
                    >
                        <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                            {React.createElement(categoryIcons[category.name] || Cpu, { 
                                size: 24, 
                                className: "text-white" 
                            })}
                        </div>
                        <h3 className="font-semibold text-[var(--color-text)] mb-1">{category.name}</h3>
                        <p className="text-sm text-[var(--color-text-dim)]">{category.skills.length} skills</p>
                    </div>
                ))}
            </div>
        </section>
    );
}