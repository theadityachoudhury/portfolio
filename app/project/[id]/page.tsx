import Navbar from "@/components/Navbar";
import ProjectPage from "@/components/ProjectPage";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function HomePage({ params }: { params: { id: string } }) {
    const project = await prisma.project.findFirst({ where: { slug: params.id } });
    if (!project) return notFound();
    const data = {
        projectImage: project.heroImage || '/projects/CodeSync.png',
        projectName: project.name,
        projectType: project.type,
        techStack: project.techStack.join(', '),
        year: project.year,
        description: project.longDescription || project.shortDescription,
        githubLink: project.githubUrl || '',
        hostedLink: project.liveUrl || '',
        feature: project.features.map(f=>({ title: f.title, details: f.details }))
    };
    return (
        <div>
            <Navbar />
            <ProjectPage data={data} />
        </div>
    );
}
