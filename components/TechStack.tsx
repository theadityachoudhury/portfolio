import React from "react";
import prisma from "@/lib/prisma";
import { Code, Database, Globe, Palette, Cpu, Wrench } from "lucide-react";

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
        "Languages": Code,
        "Tools": Wrench,
        "Frameworks": Globe,
        "Libraries": Globe,
    };

    return (
        <div>
            <div className="resume-header">
                <h2 className="resume-title">Technical Skills</h2>
            </div>

            <div className="space-y-6">
                {categories.map((category) => {
                    const IconComponent = categoryIcons[category.name] || Code;
                    return (
                        <div key={category.id} className="resume-subsection group">
                            <div className="flex items-center gap-4 resume-item-subtitle mb-6">
                                <div className="relative p-3 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/50 dark:to-purple-900/50 rounded-xl group-hover:from-indigo-200 group-hover:to-purple-200 dark:group-hover:from-indigo-800/60 dark:group-hover:to-purple-800/60 transition-all duration-300">
                                    <IconComponent size={24} className="text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors duration-300" />
                                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 dark:from-indigo-400/30 dark:to-purple-400/30 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>
                                <span className="font-bold text-xl text-gray-800 dark:text-gray-200 group-hover:text-indigo-700 dark:group-hover:text-indigo-400 transition-colors duration-300">{category.name}</span>
                            </div>
                            <div className="resume-skills-grid">
                                {category.skills.map((skill, index) => (
                                    <div key={index} className="resume-skill-item">
                                        {skill.icon && (
                                            <img 
                                                src={skill.icon} 
                                                alt={skill.name} 
                                                className="w-5 h-5 object-contain" 
                                            />
                                        )}
                                        <span>{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}