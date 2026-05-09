import SectionName from "./SectionName";
import TechStackCard from "./TechStackCard";

const techStack: Record<string, { name: string; icon: string }[]> = {
    Languages: [
        { name: "C",          icon: "/icons/c.svg" },
        { name: "C++",        icon: "/icons/cpp.svg" },
        { name: "Python",     icon: "/icons/python.svg" },
        { name: "JavaScript", icon: "/icons/javascript.svg" },
        { name: "TypeScript", icon: "/icons/typescript.svg" },
        { name: "PHP",        icon: "/icons/php.svg" },
        { name: "Java",       icon: "/icons/java.svg" },
    ],
    Frontend: [
        { name: "React",       icon: "/icons/react.svg" },
        { name: "Next.js",     icon: "/icons/nextjs.svg" },
        { name: "Tailwind CSS",icon: "/icons/tailwindcss.svg" },
        { name: "Bootstrap",   icon: "/icons/bootstrap.svg" },
    ],
    Backend: [
        { name: "Node.js",  icon: "/icons/nodejs.svg" },
        { name: "Express",  icon: "/icons/express.svg" },
    ],
    Databases: [
        { name: "MongoDB", icon: "/icons/mongodb.svg" },
        { name: "MySQL",   icon: "/icons/mysql.svg" },
    ],
    Cloud: [
        { name: "AWS", icon: "/icons/aws.svg" },
    ],
    Tools: [
        { name: "Git",    icon: "/icons/git.svg" },
        { name: "Docker", icon: "/icons/docker.svg" },
    ],
};

export default function TechStack() {
    let runningIndex = 0;

    return (
        <section className="container px-5 lg:px-48 mb-20 lg:mx-auto">
            <SectionName name="Tech Stack" side="left" />
            {Object.entries(techStack).map(([category, items]) => {
                const startIndex = runningIndex;
                runningIndex += items.length;
                return (
                    <TechStackCard
                        key={category}
                        categoryName={category}
                        categoryData={items}
                        startIndex={startIndex}
                    />
                );
            })}
        </section>
    );
}
