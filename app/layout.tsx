"use"
// app/layout.tsx
import type { Metadata } from "next"
import "./globals.css"
import { Navbar } from "@/components/Navbar"

// Clerk for authentication
import { ClerkProvider } from "@clerk/nextjs"

// Theme provider for dark/light mode
import { ThemeProvider } from "@/components/ThemeProvider"
import  ThemeToggle  from "@/components/ThemeToggle";


export const metadata: Metadata = {
  title: "Fincare",
  description: "AI powered financial advisor",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 antialiased transition-colors">
        <ClerkProvider>
          <ThemeProvider>
            {/* Navbar stays fixed at top */}
            <Navbar />
          
            {/* Page Content */}
            <main className="pt-20 px-4">{children}</main>
          </ThemeProvider>
        </ClerkProvider>
        
      </body>
    </html>
  )
}
