import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./ui/ImageWithFallback";

import {
  Clock,
  TrendingUp,
  Brain,
  Sparkles,
  ExternalLink,
  ArrowRight,
} from "lucide-react";

export function NewsSection() {
  const newsItems = [
    {
      id: 1,
      title: "AI-Powered Trading Algorithms Show 23% Better Performance in Q4",
      summary:
        "Latest research reveals artificial intelligence trading systems outperformed traditional methods, with major firms adopting AI-first investment strategies.",
      image:
        "https://images.unsplash.com/photo-1579532536935-619928decd08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      category: "AI Finance",
      time: "2 hours ago",
      trending: true,
    },
    {
      id: 2,
      title: "Federal Reserve Signals AI Integration in Economic Forecasting",
      summary:
        "The Fed announces new machine learning models to enhance economic predictions and monetary policy decisions in 2024.",
      image:
        "https://images.unsplash.com/photo-1671058561208-123b935b8b71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      category: "Central Banking",
      time: "4 hours ago",
      trending: false,
    },
    {
      id: 3,
      title: "Cryptocurrency Market Rebounds with Smart Contract Innovations",
      summary:
        "Major cryptocurrencies see significant gains as AI-enhanced smart contracts improve security and efficiency across DeFi platforms.",
      image:
        "https://images.unsplash.com/photo-1633534415766-165181ffdbb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      category: "Cryptocurrency",
      time: "6 hours ago",
      trending: true,
    },
    {
      id: 4,
      title: "Tech Giants Lead Market Rally with AI Revenue Surge",
      summary:
        "NASDAQ hits new highs as major tech companies report record AI-driven revenue growth, signaling strong future prospects.",
      image:
        "https://images.unsplash.com/photo-1629963918958-1b62cfe3fe92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      category: "Technology",
      time: "8 hours ago",
      trending: false,
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "AI Finance":
        return "text-emerald bg-emerald/10";
      case "Central Banking":
        return "text-blue-600 dark:text-blue-400 bg-blue-600/10";
      case "Cryptocurrency":
        return "text-purple-600 dark:text-purple-400 bg-purple-600/10";
      case "Technology":
        return "text-orange-600 dark:text-orange-400 bg-orange-600/10";
      default:
        return "text-emerald bg-emerald/10";
    }
  };

  return (
    <section id="news" className="py-20 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-32 -left-20 w-96 h-96 bg-emerald-100 dark:bg-emerald-900/20 rounded-full mix-blend-multiply filter blur-xl opacity-50"></div>
        <div className="absolute bottom-32 -right-20 w-96 h-96 bg-blue-100 dark:bg-blue-900/20 rounded-full mix-blend-multiply filter blur-xl opacity-50"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 glass-card px-6 py-3 rounded-full mb-6">
            <Brain className="w-5 h-5 text-emerald" />
            <span className="text-sm font-medium text-foreground">AI-Curated</span>
            <Sparkles className="w-4 h-4 text-emerald animate-pulse" />
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Latest Financial
            <span className="ai-text-gradient block mt-2">NEWS</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Stay ahead with AI-curated financial news and market insights. Our
            intelligent system filters the most relevant updates for smart
            investors.
          </p>
        </div>

        {/* News Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
          {newsItems.map((news, index) => (
            <Card
              key={news.id}
              className={`group glass-card border-0 overflow-hidden hover:scale-[1.02] transition-all duration-500 hover:shadow-2xl cursor-pointer ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className={`${index === 0 ? "md:flex md:gap-8" : ""}`}>
                {/* Image */}
                <div
                  className={`relative overflow-hidden ${
                    index === 0 ? "md:w-1/2" : ""
                  }`}
                >
                  <ImageWithFallback
                    src={news.image}
                    alt={news.title}
                    className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                      index === 0 ? "h-48 sm:h-64 md:h-full" : "h-40 sm:h-48"
                    }`}
                  />

                  {/* Category badge */}
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                    <span
                      className={`px-2 py-1 sm:px-3 rounded-full text-xs font-semibold ${getCategoryColor(
                        news.category
                      )}`}
                    >
                      {news.category}
                    </span>
                  </div>

                  {/* Trending badge */}
                  {news.trending && (
                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 glass-card px-2 py-1 sm:px-3 rounded-full">
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-emerald" />
                        <span className="text-xs font-semibold text-emerald">
                          Trending
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <CardContent
                  className={`p-4 sm:p-6 ${
                    index === 0
                      ? "md:w-1/2 md:flex md:flex-col md:justify-center"
                      : ""
                  }`}
                >
                  <div className="space-y-3 sm:space-y-4">
                    {/* Time */}
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{news.time}</span>
                    </div>

                    {/* Title */}
                    <h3
                      className={`font-bold text-foreground group-hover:text-emerald transition-colors leading-tight ${
                        index === 0
                          ? "text-lg sm:text-xl md:text-2xl"
                          : "text-base sm:text-lg"
                      }`}
                    >
                      {news.title}
                    </h3>

                    {/* Summary */}
                    <p
                      className={`text-muted-foreground leading-relaxed ${
                        index === 0 ? "text-sm sm:text-base" : "text-sm"
                      }`}
                    >
                      {news.summary}
                    </p>

                    {/* Read more */}
                    <div className="flex items-center gap-2 text-emerald font-medium group-hover:gap-3 transition-all duration-300">
                      <span className="text-sm">Read full article</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {/* AI Insights Panel */}
        <div className="glass-card p-6 sm:p-8 rounded-2xl mb-12">
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 ai-gradient rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Brain className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">
                AI Market Analysis
              </h4>
              <p className="text-sm text-muted-foreground">
                Real-time sentiment analysis across 10,000+ financial sources
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 ai-gradient rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">
                Trend Prediction
              </h4>
              <p className="text-sm text-muted-foreground">
                Machine learning models predict market movements with 89%
                accuracy
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 ai-gradient rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Smart Alerts</h4>
              <p className="text-sm text-muted-foreground">
                Personalized notifications for news that impacts your portfolio
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto ai-gradient hover:scale-105 text-white px-6 sm:px-8 py-4 sm:py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-medium"
            >
              <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              View All Financial News
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto glass-card border-0 hover:scale-105 px-6 sm:px-8 py-4 sm:py-6 rounded-xl transition-all duration-300 font-medium"
            >
              <Brain className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              Get AI News Digest
            </Button>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground mt-6">
            News powered by AI • Updated every 5 minutes • 24/7 market coverage
          </p>
        </div>
      </div>
    </section>
  );
}
