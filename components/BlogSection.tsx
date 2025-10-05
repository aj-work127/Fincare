import React from "react";
import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./ui/ImageWithFallback";


export default function BlogSection() {
  const blogPosts = [
    {
      title: "5 Essential Steps to Start Your Retirement Planning",
      excerpt:
        "Learn the fundamental strategies every professional should know to secure their financial future.",
      date: "March 15, 2024",
      image:
        "https://images.unsplash.com/photo-1574884280706-7342ca3d4231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
      category: "Retirement",
    },
    {
      title: "Investment Strategies for Market Volatility",
      excerpt:
        "Discover how to protect and grow your investments during uncertain economic times.",
      date: "March 10, 2024",
      image:
        "https://images.unsplash.com/photo-1730382624761-af8112d26209?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
      category: "Investing",
    },
    {
      title: "Tax Planning Tips for Small Business Owners",
      excerpt:
        "Maximize your tax savings with proven strategies designed specifically for entrepreneurs.",
      date: "March 5, 2024",
      image:
        "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=tinysrgb&fit=max&fm=jpg",
      category: "Tax Planning",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-navy mb-4">
            Financial Insights & Tips
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Stay informed with our latest articles on financial planning,
            investment strategies, and market insights.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card
              key={index}
              className="group shadow-xl border-0 hover:shadow-2xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-slate-600 mb-3">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </div>
                <h3 className="text-xl font-semibold text-navy mb-3 group-hover:text-emerald-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <button className="flex items-center gap-2 text-emerald-600 font-medium group-hover:gap-3 transition-all duration-300">
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
