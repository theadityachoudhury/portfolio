import React from "react";

export interface Feature {
    title: string;
    details: string[];
}

const FeaturesList = ({ features }: { features: Feature[] }) => {
    if(!features || features.length===0) return null;
    return (
        <div className="space-y-8">
            <h1 className="text-4xl font-bold my-6 text-center sm:text-left">Features</h1>
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((feature, index) => (
                    <div key={index} className="bg-slate-900 p-5 rounded-xl border border-slate-800 hover:border-indigo-500 transition-colors">
                        <h2 className="text-xl font-semibold text-indigo-400 mb-3">{feature.title}</h2>
                        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300">
                            {feature.details.map((detail, detailIndex) => (
                                <li key={detailIndex}>{detail}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FeaturesList;
