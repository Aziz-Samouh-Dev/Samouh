import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Navbar } from "../components/Navbar"; // client component
import { ScrollToTop } from "../components/ui/ScrollToTop"; // client component

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Next.js metadata for SEO / title
export const metadata: Metadata = {
  title: "Aziz Samouh | Full Stack Developer",
  description: "Portfolio built with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Tailwind CDN */}
        <script src="https://cdn.tailwindcss.com"></script>

        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />

        {/* Custom Tailwind Config */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              tailwind.config = {
                darkMode: 'class',
                theme: {
                  extend: {
                    fontFamily: { sans: ['Inter', 'sans-serif'] },
                    colors: {
                      apple: { 
                        bg: '#000000', 
                        card: '#1c1c1e', 
                        text: '#f5f5f7', 
                        gray: '#86868b',
                        blue: '#2997ff',
                        darkblue: '#0071e3'
                      }
                    },
                    animation: {
                      'fade-in-up': 'fadeInUp 1s ease-out forwards',
                      'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                      'blob': 'blob 7s infinite',
                      'scroll': 'scroll 20s linear infinite',
                      'float': 'float 6s ease-in-out infinite'
                    },
                    keyframes: {
                      fadeInUp: { '0%': {opacity:'0', transform:'translateY(30px)'}, '100%': {opacity:'1', transform:'translateY(0)'} },
                      blob: { '0%':{transform:'translate(0px,0px) scale(1)'}, '33%':{transform:'translate(30px,-50px) scale(1.1)'}, '66%':{transform:'translate(-20px,20px) scale(0.9)'}, '100%':{transform:'translate(0px,0px) scale(1)'} },
                      scroll: { '0%': {transform:'translateX(0)'}, '100%':{transform:'translateX(-50%)'} },
                      float: { '0%,100%': {transform:'translateY(0)'}, '50%':{transform:'translateY(-20px)'} }
                    }
                  }
                }
              }
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gray-50 dark:bg-black text-zinc-900 dark:text-white relative overflow-x-hidden selection:bg-apple-blue selection:text-white transition-colors duration-500`}
      >
        {/* Global Noise Pattern */}
        <div className="bg-noise"></div>

        {/* Animated Floating Background Orbs */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-400/30 dark:bg-blue-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-70 animate-blob"></div>
          <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-violet-400/30 dark:bg-violet-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-cyan-400/30 dark:bg-cyan-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[120px] opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <Navbar />
          <main>{children}</main>
        </div>

        <ScrollToTop />
      </body>
    </html>
  );
}
