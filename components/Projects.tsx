import SectionName from "./SectionName";
import ProjectCard from "./ProjectCard";
import prisma from "@/lib/prisma";
import { Code, Layers, Sparkles } from "lucide-react";

export default async function Projects() {
    const projects = await prisma.project.findMany({ 
        where: { published: true }, 
        orderBy: { order: 'asc' } 
    });

    return (
        <section className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
            {/* Section header */}
            <div className="text-center mb-16">
                <SectionName name="Featured Projects" side="center" />
                <p className="text-[var(--color-text-dim)] text-lg max-w-2xl mx-auto leading-relaxed">
                    A showcase of my recent work, featuring modern web applications built with cutting-edge technologies.
                </p>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <div className="card p-6 text-center group hover:scale-105 transition-transform duration-500">
                    <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                        <Code className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold gradient-text-primary">{projects.length}+</h3>
                    <p className="text-[var(--color-text-dim)] text-sm">Projects Completed</p>
                </div>
                
                <div className="card p-6 text-center group hover:scale-105 transition-transform duration-500">
                    <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center">
                        <Layers className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold gradient-text-primary">10+</h3>
                    <p className="text-[var(--color-text-dim)] text-sm">Technologies Used</p>
                </div>
                
                <div className="card p-6 text-center group hover:scale-105 transition-transform duration-500">
                    <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold gradient-text-primary">2+</h3>
                    <p className="text-[var(--color-text-dim)] text-sm">Years Experience</p>
                </div>
            </div>

            {/* Projects grid */}
            {projects.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div 
                            key={project.id} 
                            className="fade-in-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <ProjectCard project={{
                                projectImage: project.heroImage || '/projects/CodeSync.png',
                                projectName: project.name,
                                projectType: project.type,
                                techStack: project.techStack.join(', '),
                                year: project.year,
                                description: project.shortDescription,
                                githubLink: project.githubUrl || '',
                                hostedLink: project.liveUrl || '#'
                            }} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-500 to-gray-700 rounded-2xl flex items-center justify-center">
                        <Code className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No projects yet</h3>
                    <p className="text-[var(--color-text-dim)]">Check back soon for exciting projects!</p>
                </div>
            )}

            {/* Call to action */}
            <div className="text-center mt-16">
                <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-600/30 rounded-full text-sm text-[var(--color-text-dim)]">
                    <Sparkles size={16} className="text-blue-500" />
                    <span>More exciting projects coming soon!</span>
                </div>
            </div>
        </section>
    );
}
