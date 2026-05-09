import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProjectPage from "@/components/ProjectPage";
import { getProjectById, data } from "@/utils/projects";

interface Props {
    params: { id: string };
}

export async function generateStaticParams() {
    return data.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props) {
    const project = getProjectById(params.id);
    if (!project) return { title: "Project Not Found" };
    return {
        title: `${project.projectName} — Aditya Choudhury`,
        description: project.description,
    };
}

export default function ProjectDetailPage({ params }: Props) {
    const project = getProjectById(params.id);
    if (!project) notFound();

    return (
        <div className="min-h-screen" style={{ backgroundColor: "#090009" }}>
            <Navbar />
            <div className="pt-24">
                <ProjectPage data={project} />
            </div>
        </div>
    );
}
