import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

// Using Inter for body text and JetBrains Mono for code
const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Aditya Choudhury - Full Stack Developer",
  description: "Portfolio of Aditya Choudhury - Full Stack Developer, UI/UX Enthusiast, and Tech Explorer",
  keywords: ["Aditya Choudhury", "Full Stack Developer", "React", "Next.js", "TypeScript", "Portfolio"],
  authors: [{ name: "Aditya Choudhury" }],
  creator: "Aditya Choudhury",
  openGraph: {
    title: "Aditya Choudhury - Full Stack Developer",
    description: "Portfolio of Aditya Choudhury - Full Stack Developer, UI/UX Enthusiast, and Tech Explorer",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Choudhury - Full Stack Developer",
    description: "Portfolio of Aditya Choudhury - Full Stack Developer, UI/UX Enthusiast, and Tech Explorer",
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#6366f1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <div className="min-h-screen">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
