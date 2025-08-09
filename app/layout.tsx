"use client"

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals-modern.css";
import { ModernSidebar } from "@/components/layout/modern-sidebar";
import { Header } from "@/components/layout/header";
import { Providers } from "./providers";
import { useState } from "react";
import { Menu } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <Providers>
          <div className="relative min-h-screen bg-background">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-surface border border-border shadow-lg hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* Sidebar - always visible on desktop, controlled on mobile */}
            <ModernSidebar 
              isOpen={sidebarOpen} 
              onClose={() => setSidebarOpen(false)} 
            />
            
            {/* Mobile Overlay */}
            {sidebarOpen && (
              <div 
                className="lg:hidden fixed inset-0 z-30 bg-black/50 backdrop-blur-sm"
                onClick={() => setSidebarOpen(false)}
              />
            )}

            {/* Header */}
            <Header isMobile={true} />
            
            {/* Main Content */}
            <main className="lg:ml-[320px] mt-16 lg:mt-18 p-4 sm:p-6 lg:p-8 transition-all duration-300">
              <div className="max-w-[1600px] mx-auto">
                {children}
              </div>
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}