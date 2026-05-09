import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ImageGallery from "@/components/ImageGallery";
import features from "@/config/features";

export const metadata = {
    title: "Photos — Aditya Choudhury",
    description: "Photography by Aditya Choudhury",
};

export default function PhotosPage() {
    if (!features.photos) notFound();
    return (
        <div className="min-h-screen" style={{ backgroundColor: "#090009" }}>
            <Navbar />
            <div className="pt-24 pb-16">
                <div className="text-center mb-12 px-6">
                    <p className="text-gray-500 text-sm uppercase tracking-widest mb-2">Through the lens</p>
                    <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">Photography</h1>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Moments captured — landscapes, street scenes, and everyday life.
                    </p>
                </div>
                <ImageGallery />
            </div>
        </div>
    );
}
