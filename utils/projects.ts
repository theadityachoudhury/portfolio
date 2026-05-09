export interface ProjectFeature {
    title: string;
    details: string[];
}

export interface Project {
    id: string;
    projectImage: string;
    projectName: string;
    projectType: string;
    techStack: string;
    year: number;
    description: string;
    githubLink: string;
    hostedLink: string;
    isLive?: boolean;
    longDescription?: string;
    features?: ProjectFeature[];
}

export const data: Project[] = [
    {
        id: "codesync",
        projectImage: "/projects/CodeSync.png",
        projectName: "CodeSync",
        projectType: "Full-Stack",
        techStack: "React, ExpressJS, MongoDB, AWS, WebSockets",
        year: 2024,
        description: "Real-time collaborative code editor with chat, file management, and secure authentication. Organize projects in unique rooms for seamless teamwork.",
        githubLink: "https://github.com/theadityachoudhury/realtime-code-editor",
        hostedLink: "https://editor.adityachoudhury.com",
        longDescription: "CodeSync brings teams together in a shared coding environment. Built with WebSockets for sub-millisecond sync, it supports multiple simultaneous editors, per-room file trees, and in-app chat — all behind a secure JWT auth layer deployed on AWS.",
        features: [
            {
                title: "Real-time Collaborative Editing",
                details: ["Multiple users edit the same file simultaneously", "See cursors and changes from collaborators in real-time"],
            },
            {
                title: "In-editor Chat",
                details: ["Group and private messaging", "Persistent chat history per room"],
            },
            {
                title: "File Manager",
                details: ["Create, rename, delete files and folders", "Drag-and-drop upload", "Organize projects across rooms"],
            },
            {
                title: "Authentication",
                details: ["Secure JWT login", "Email verification for new users", "Password reset via email"],
            },
            {
                title: "Multiple Rooms",
                details: ["Separate rooms per project or team", "Customizable room settings"],
            },
        ],
    },
    {
        id: "evently",
        projectImage: "https://raw.githubusercontent.com/theadityachoudhury/Event-Manager-Frontend/main/public/assets/ss/01.png",
        projectName: "Evently",
        projectType: "Full-Stack",
        techStack: "React, ExpressJS, MongoDB, AWS",
        year: 2024,
        description: "Hassle-free event management — create events, track attendance, and share photos with participants. Handles both formal and informal events.",
        githubLink: "https://github.com/theadityachoudhury/Event-Manager-Backend",
        hostedLink: "https://evently.adityachoudhury.com",
        longDescription: "Evently is a full-stack event management platform. Organizers can create events, manage RSVPs, and share media galleries with attendees — all from a responsive dashboard.",
        features: [
            { title: "Event Creation", details: ["Create public or private events", "Add descriptions, dates, and capacity"] },
            { title: "Attendance Tracking", details: ["QR-code check-in system", "Real-time attendance dashboard"] },
            { title: "Photo Sharing", details: ["Upload and share event photos", "Gallery view for attendees"] },
        ],
    },
    {
        id: "shortly",
        projectName: "URL Shortener",
        projectType: "Full-Stack",
        techStack: "Next.js, MongoDB, Vercel",
        year: 2024,
        description: "Shorten any URL in seconds and share it instantly. Clean, fast, and deployed on Vercel.",
        githubLink: "https://github.com/theadityachoudhury/url-shortner",
        projectImage: "https://raw.githubusercontent.com/theadityachoudhury/url-shortner/main/shortly.png",
        hostedLink: "https://shortly.adityachoudhury.com",
        features: [
            { title: "Link Shortening", details: ["Generate short URLs instantly", "Custom slug support"] },
            { title: "Analytics", details: ["Click count tracking", "Redirect history"] },
        ],
    },
    {
        id: "auth-starter",
        projectName: "Auth Starter Pack (TS)",
        projectType: "Backend",
        techStack: "ExpressJS, MongoDB, TypeScript",
        year: 2024,
        description: "Production-ready authentication starter with JWT, refresh tokens, and email verification — built in TypeScript.",
        githubLink: "https://github.com/theadityachoudhury/ts-node-starter-project",
        hostedLink: "https://github.com/theadityachoudhury/ts-node-starter-project",
        projectImage: "/projects/ts-node-starter.jpg",
        features: [
            { title: "JWT Auth", details: ["Access + refresh token pair", "Secure httpOnly cookies"] },
            { title: "Email Verification", details: ["Nodemailer integration", "Account activation flow"] },
        ],
    },
    {
        id: "pg-backend",
        projectName: "PG Backend",
        projectType: "Backend",
        techStack: "ExpressJS, MongoDB",
        year: 2024,
        description: "REST API backend for a PG (Paying Guest) management system — handles tenant records, payments, and room allocation.",
        githubLink: "https://github.com/theadityachoudhury/PG",
        hostedLink: "https://pgbackend.adityachoudhury.com/",
        projectImage: "/projects/pg-backend.jpeg",
        features: [
            { title: "Tenant Management", details: ["Add/update/remove tenants", "Room assignment logic"] },
            { title: "Payment Tracking", details: ["Monthly rent records", "Payment status dashboard"] },
        ],
    },
    {
        id: "pricewise",
        projectName: "PiceWise — Price Tracker",
        projectType: "Full-Stack",
        techStack: "React, Next.js, MongoDB",
        year: 2024,
        description: "Track your favourite product prices and get notified automatically when prices drop.",
        githubLink: "https://github.com/theadityachoudhury/price-tracker",
        hostedLink: "https://pricewise.adityachoudhury.com",
        projectImage: "/projects/pricewise.png",
        features: [
            { title: "Price Tracking", details: ["Monitor products from major retailers", "Price history charts"] },
            { title: "Drop Alerts", details: ["Email notifications on price drops", "Custom threshold setting"] },
        ],
    },
    {
        id: "fileMailer",
        projectName: "File-Mailer / StudySync",
        projectType: "Full-Stack",
        techStack: "React, ExpressJS, MongoDB",
        year: 2024,
        description: "Send files directly to email addresses — designed originally as a study material sharing tool for students.",
        githubLink: "https://github.com/theadityachoudhury/File-Mailer",
        hostedLink: "https://mailer.adityachoudhury.com",
        projectImage: "/projects/fileMailer.png",
        features: [
            { title: "File Upload & Send", details: ["Upload files up to 25 MB", "Send to multiple recipients"] },
            { title: "Study Sync", details: ["Organize notes by subject", "Share with classmates in one click"] },
        ],
    },
    {
        id: "motomagicians",
        projectName: "MotoMagicians",
        projectType: "Backend",
        techStack: "ExpressJS, MongoDB",
        year: 2023,
        description: "Backend API for a bike servicing system — manages service bookings, technician assignments, and status tracking.",
        githubLink: "https://github.com/theadityachoudhury/four-gear",
        hostedLink: "https://github.com/theadityachoudhury/four-gear",
        projectImage: "/projects/fourgear.png",
        features: [
            { title: "Service Booking", details: ["Schedule bike servicing", "Manage service slots"] },
            { title: "Technician Management", details: ["Assign jobs to technicians", "Track completion status"] },
        ],
    },
];

export function getProjectById(id: string): Project | undefined {
    return data.find((p) => p.id === id);
}
