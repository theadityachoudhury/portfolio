import SectionName from "./SectionName";
import ProjectCard from "./ProjectCard";
import { data } from "@/utils/projects";

export default function Projects() {
    return (
        <section className="container px-5 lg:px-48 mb-20 lg:mx-auto">
            <SectionName name="Projects" side="right" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {data.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </section>
    );
}
