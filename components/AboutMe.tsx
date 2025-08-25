import prisma from "@/lib/prisma";
import { Mail, MapPin, Phone, Linkedin, Github } from "lucide-react";

export default async function AboutMe() {
    const profile = await prisma.profile.findFirst();
    
    return (
        <div>
            {/* Header with name and contact info */}
            <div className="text-center border-b-2 border-gray-300 dark:border-gray-600 pb-6 mb-8">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    {profile?.name || 'Aditya Narayana Choudhury'}
                </h1>
                <div className="text-lg text-blue-600 dark:text-purple-400 font-medium mb-4">
                    {profile?.roles?.[0] || 'Full Stack Developer'}
                </div>
                
                {/* Contact Information */}
                <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-4xl mx-auto">
                    <div className="resume-contact-item-inline">
                        <Mail size={16} />
                        <a href={`mailto:${profile?.contactEmail || 'contact@example.com'}`}>
                            {profile?.contactEmail || 'contact@example.com'}
                        </a>
                    </div>
                    <div className="resume-contact-item-inline">
                        <Phone size={16} />
                        <span>+91 XXXXX XXXXX</span>
                    </div>
                    <div className="resume-contact-item-inline">
                        <MapPin size={16} />
                        <span>India</span>
                    </div>
                    <div className="resume-contact-item-inline">
                        <Linkedin size={16} />
                        <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
                            LinkedIn
                        </a>
                    </div>
                    <div className="resume-contact-item-inline">
                        <Github size={16} />
                        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
                            GitHub
                        </a>
                    </div>
                </div>
            </div>

            {/* Professional Summary */}
            <div className="resume-header">
                <h2 className="resume-title">Professional Summary</h2>
            </div>
            
            <div className="resume-subsection">
                {profile?.aboutBullets && profile.aboutBullets.length > 0 ? (
                    <div className="space-y-4">
                        {profile.aboutBullets.map((bullet, i) => (
                            <div key={i} className="flex items-start gap-3 group">
                                <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 group-hover:bg-purple-500 transition-colors duration-300"></div>
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors duration-300">
                                    {bullet}
                                </p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="prose prose-gray dark:prose-invert max-w-none">
                        <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                            Passionate <span className="font-semibold text-indigo-600 dark:text-purple-400">full-stack developer</span> with expertise in modern web technologies including 
                            <span className="font-medium"> React, Node.js, and cloud platforms</span>. 
                            Experienced in building <span className="font-medium">scalable applications</span>, implementing responsive designs, and collaborating in agile development environments.
                        </p>
                        <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300 mt-4">
                            Strong <span className="font-semibold text-indigo-600 dark:text-purple-400">problem-solving skills</span> with a focus on clean, maintainable code and 
                            <span className="font-medium"> user-centered design</span>.
                        </p>
                    </div>
                )}
            </div>

            {/* Current Role */}
            {profile?.currentCompany && (
                <div className="resume-subsection">
                    <div className="resume-item-title">Current Position</div>
                    <div className="resume-item-description">
                        Currently working at <strong>{profile.currentCompany}</strong>
                    </div>
                </div>
            )}
        </div>
    );
}