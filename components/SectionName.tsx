export default function SectionName({ name, side }: { name: string, side?: string }) {
    if (side === "center") {
        return (
            <div className="flex flex-col items-center gap-4 mb-12">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-red-500"></div>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold gradient-text-primary text-center">
                    {name}
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
            </div>
        );
    }
    
    if (side === "left") {
        return (
            <div className="flex items-center gap-6 mb-12">
                <div className="flex flex-col items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-purple-500"></div>
                    <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold gradient-text-primary">
                    {name}
                </h2>
                <div className="flex-1 h-px bg-gradient-to-r from-[var(--color-accent)] to-transparent"></div>
            </div>
        );
    }
    
    // Right side (default)
    return (
        <div className="flex items-center gap-6 mb-12">
            <div className="flex-1 h-px bg-gradient-to-l from-[var(--color-accent)] to-transparent"></div>
            <h2 className="text-3xl lg:text-4xl font-bold gradient-text-primary">
                {name}
            </h2>
            <div className="flex flex-col items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gradient-to-bl from-purple-500 to-blue-500"></div>
                <div className="w-1 h-8 bg-gradient-to-t from-purple-500 to-blue-500 rounded-full"></div>
            </div>
        </div>
    );
}