import prisma from "@/lib/prisma";
import { Mail, MapPin, Calendar } from "lucide-react";
import AboutMeDynamic from "./AboutMeDynamic";

export default async function AboutMe() {
    const profile = await prisma.profile.findFirst();
    
    return (
        <section className="relative max-w-7xl mx-auto px-6 lg:px-8 py-12">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
                {/* Main content */}
                <div className="lg:col-span-8 space-y-6">
                    {/* Hero greeting */}
                    <div className="space-y-3">
                        <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                            <span className="block text-[var(--color-text-dim)] text-2xl lg:text-3xl font-normal mb-2">
                                Hello, I'm
                            </span>
                            <span className="gradient-text-primary">{profile?.name || 'Aditya Choudhury'}</span>
                        </h1>
                        <AboutMeDynamic initialRoles={profile?.roles || ['Full Stack Developer', 'UI/UX Enthusiast', 'Tech Explorer']} />
                    </div>

                    {/* About section */}
                    <div className="space-y-4">
                        <div className="prose prose-invert max-w-none">
                            <h3 className="text-xl font-semibold text-[var(--color-text)] mb-4 flex items-center gap-2">
                                <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                                About me
                            </h3>
                            <div className="space-y-3">
                                {profile?.aboutBullets.map((bullet, i) => (
                                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-[var(--color-surface)]/50 transition-colors duration-300">
                                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mt-3 flex-shrink-0"></div>
                                        <p className="text-[var(--color-text-dim)] leading-relaxed">{bullet}</p>
                                    </div>
                                )) || (
                                    <p className="text-[var(--color-text-dim)] leading-relaxed">
                                        Passionate developer with expertise in modern web technologies and a love for creating beautiful, functional applications.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Currently section */}
                    <div className="space-y-3">
                        <h3 className="text-xl font-semibold text-[var(--color-text)] flex items-center gap-2">
                            <div className="w-1 h-6 bg-gradient-to-b from-green-500 to-blue-500 rounded-full"></div>
                            Currently
                        </h3>
                        <div className="flex items-start gap-3 p-4 rounded-lg bg-[var(--color-surface)]/30 border border-[var(--color-border)]/50">
                            <div className="w-2 h-2 rounded-full bg-green-500 mt-3 animate-pulse flex-shrink-0"></div>
                            <p className="text-[var(--color-text-dim)]">
                                Working at <span className="text-[var(--color-text)] font-medium">{profile?.currentCompany || 'seeking new opportunities'}</span>
                            </p>
                        </div>
                    </div>

                    {/* Contact CTA */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <a
                            href={`mailto:${profile?.contactEmail || 'aditya@example.com'}`}
                            className="btn-primary group"
                        >
                            <Mail size={18} className="group-hover:rotate-12 transition-transform duration-300" />
                            <span>Let's work together</span>
                        </a>
                        <a
                            href="/resume/Aditya_Narayana_Choudhury.pdf"
                            target="_blank"
                            className="btn-secondary"
                        >
                            <span>View Resume</span>
                        </a>
                    </div>
                </div>

                {/* Sidebar with quick info */}
                <div className="lg:col-span-4 space-y-4">
                    <div className="card p-6 space-y-4">
                        <h3 className="text-lg font-semibold gradient-text-primary">Quick Info</h3>
                        
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                                    <MapPin size={16} className="text-white" />
                                </div>
                                <div>
                                    <p className="text-sm text-[var(--color-text-dim)]">Location</p>
                                    <p className="font-medium">India</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center">
                                    <Calendar size={16} className="text-white" />
                                </div>
                                <div>
                                    <p className="text-sm text-[var(--color-text-dim)]">Available for</p>
                                    <p className="font-medium">Freelance & Full-time</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                                    <Mail size={16} className="text-white" />
                                </div>
                                <div>
                                    <p className="text-sm text-[var(--color-text-dim)]">Contact</p>
                                    <p className="font-medium truncate">{profile?.contactEmail || 'aditya@example.com'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Fun fact or additional info */}
                    <div className="card-glass p-6">
                        <h4 className="font-medium mb-3">💡 Fun Fact</h4>
                        <p className="text-sm text-[var(--color-text-dim)] leading-relaxed">
                            I believe the best code is not just functional, but also beautiful and maintainable. Always learning, always building.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}