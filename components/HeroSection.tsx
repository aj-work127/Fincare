"use client"

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button"
import { Brain, Sparkles, MessageCircle } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  const router = useRouter();
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-white via-slate-50 to-emerald-50 dark:from-slate-900 dark:via-slate-800 dark:to-emerald-900/20">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-emerald-200 dark:bg-emerald-900/30 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
        <div className="absolute -bottom-32 -left-40 w-80 h-80 bg-blue-200 dark:bg-blue-900/30 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-12 sm:pb-20 flex items-center min-h-screen">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full">
          {/* Left Text Content */}
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-2 glass-card px-3 sm:px-4 py-2 rounded-full">
                  <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-emerald" />
                  <span className="text-xs sm:text-sm font-medium text-foreground">AI-Powered Advisory</span>
                  <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-emerald animate-pulse" />
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                Your
                <span className="ai-text-gradient block mt-1 sm:mt-2">AI Financial Partner</span>
                <span className="text-foreground block">For Life</span>
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed">
                Experience the future of financial planning with our AI-powered platform.
                Get personalized insights, 24/7 guidance, and smart strategies tailored to your unique goals.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button
                size="lg"
                onClick={() => router.push("/dash")}
                className="w-full sm:w-auto ai-gradient hover:scale-105 text-white px-6 sm:px-8 py-4 sm:py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-medium text-sm sm:text-base"
              >
                Start Now
              </Button>
               <Button
                variant="outline"
                size="lg"
                onClick={() => router.push("/ai-chat")}
                className="w-full sm:w-auto glass-card border-0 hover:scale-105 px-6 sm:px-8 py-4 sm:py-6 rounded-xl transition-all duration-300 font-medium group text-sm sm:text-base"
                  >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:animate-pulse" />
                  Try AI Chat
              </Button>
              
            </div>

            {/* Stats */}
            <div className="flex items-center justify-center sm:justify-start gap-4 sm:gap-8 pt-4 sm:pt-6">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold ai-text-gradient">24/7</div>
                <div className="text-xs sm:text-sm text-muted-foreground">AI Support</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-foreground">99.9%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Accuracy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-foreground">$2B+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">AI-Managed</div>
              </div>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative mt-8 lg:mt-0">
            <div className="relative glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-8 floating">
              <Image
                src="/img1.jpg"
                alt="AI Financial Dashboard"
                width={800}
                height={600}
                className="w-full h-48 sm:h-64 lg:h-80 object-cover rounded-xl sm:rounded-2xl"
              />

              {/* AI status badge */}
              <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 glass-card px-3 py-1 sm:px-4 sm:py-2 rounded-full pulse-ai">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald rounded-full animate-pulse"></div>
                  <span className="text-xs sm:text-sm font-medium text-foreground">AI Active</span>
                </div>
              </div>
            </div>

            {/* Floating AI assistant */}
            <div className="hidden sm:block absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-6 glass-card p-4 lg:p-6 rounded-2xl shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 lg:w-10 lg:h-10 ai-gradient rounded-full flex items-center justify-center">
                  <Brain className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs lg:text-sm text-emerald font-medium">AI Assistant</div>
                  <div className="text-sm lg:text-lg font-bold text-foreground">Ready to Help</div>
                </div>
              </div>
            </div>

            {/* Smart insights card */}
            <div className="hidden sm:block absolute -top-4 -left-4 lg:-top-6 lg:-left-6 glass-card p-3 lg:p-4 rounded-xl shadow-lg">
              <div className="text-xs text-emerald font-medium mb-1">Smart Insight</div>
              <div className="text-xs lg:text-sm font-semibold text-foreground">Save 23% more</div>
              <div className="text-xs text-muted-foreground">with AI optimization</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
