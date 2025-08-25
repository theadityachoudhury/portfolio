import prisma from "@/lib/prisma";
import { ExternalLink, Github } from "lucide-react";

export default async function Projects() {
    const projects = await prisma.project.findMany({ 
        where: { published: true }, 
        orderBy: { order: 'asc' } 
    });

    if (!projects.length) {
        return (
            <div>
                <div className="resume-header">
                    <h2 className="resume-title">Featured Projects</h2>
                </div>
                <div className="text-center py-8">
                    <p className="text-gray-600">Featured projects will be displayed here soon.</p>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="resume-header">
                <h2 className="resume-title">Featured Projects</h2>
            </div>

            <div className="resume-projects-grid">
                {projects.map((project) => (
                    <div key={project.id} className="resume-project-item">
                        <div className="resume-item-title mb-2">{project.name}</div>
                        <div className="resume-item-meta mb-3">{project.year}</div>
                        <div className="resume-item-description">
                            <p className="mb-3">{project.shortDescription}</p>
                            
                            {project.features && project.features.length > 0 && (
                                <ul className="space-y-1 mb-3">
                                    {project.features.slice(0, 3).map((feature: any, index: number) => (
                                        <li key={index} className="text-sm">• {feature.title}</li>
                                    ))}
                                </ul>
                            )}
                            
                            <div className="resume-tech-stack">
                                {project.techStack.map((tech, index) => (
                                    <span key={index} className="resume-tech-tag">{tech}</span>
                                ))}
                            </div>
                            
                            <div className="flex gap-3 mt-4">
                                {project.liveUrl && (
                                    <a 
                                        href={project.liveUrl} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1 text-blue-600 text-sm hover:underline"
                                    >
                                        <ExternalLink size={14} />
                                        Live Demo
                                    </a>
                                )}
                                {project.githubUrl && (
                                    <a 
                                        href={project.githubUrl} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1 text-blue-600 text-sm hover:underline"
                                    >
                                        <Github size={14} />
                                        Source Code
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
