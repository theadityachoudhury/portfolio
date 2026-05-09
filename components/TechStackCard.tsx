"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const itemVariants = {
    hidden: { opacity: 0, scale: 0.7, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            type: "spring" as const,
            stiffness: 160,
            damping: 18,
            delay: i * 0.06,
        },
    }),
};

export default function TechStackCard({
    categoryName,
    categoryData,
    startIndex = 0,
}: {
    categoryName: string;
    categoryData: { name: string; icon: string }[];
    startIndex?: number;
}) {
    return (
        <div className="mb-10">
            <p className="text-lg font-semibold text-gray-400 uppercase tracking-widest mb-4">
                {categoryName}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {categoryData.map((data, index) => (
                    <motion.div
                        key={index}
                        custom={startIndex + index}
                        variants={itemVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-40px" }}
                        whileHover={{
                            scale: 1.07,
                            borderColor: "rgba(168,85,247,0.6)",
                            boxShadow: "0 0 20px rgba(168,85,247,0.3)",
                            transition: { duration: 0.2 },
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-3 glass-card rounded-xl p-3 border border-purple-500/15 cursor-default"
                    >
                        <motion.div
                            className="flex-shrink-0 bg-purple-900/30 p-2 rounded-lg border border-purple-500/20"
                            whileHover={{ rotate: [0, -5, 5, 0], transition: { duration: 0.4 } }}
                        >
                            <Image
                                src={data.icon}
                                alt={data.name}
                                width={36}
                                height={36}
                                className="w-9 h-9 object-contain"
                            />
                        </motion.div>
                        <span className="text-sm font-medium text-gray-200">{data.name}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
