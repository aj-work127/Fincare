import React, { ReactNode, ButtonHTMLAttributes, HTMLAttributes } from "react";
import { Star, Award, Briefcase, Calendar, CheckCircle2 } from "lucide-react";

// ✅ Button with proper typing
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
}
const Button: React.FC<ButtonProps> = ({ children, className = "", ...props }) => (
  <button
    className={`px-4 py-2 rounded-lg font-medium transition ${className}`}
    {...props}
  >
    {children}
  </button>
);

// ✅ Badge with proper typing
interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  className?: string;
}
const Badge: React.FC<BadgeProps> = ({ children, className = "", ...props }) => (
  <span
    className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${className}`}
    {...props}
  >
    {children}
  </span>
);

const caProfiles = [
  {
    
    id: "1",
    name: "Rajesh Kumar",
    credentials: "CA, CPA",
    specialization: ["Tax Planning", "Corporate Finance", "GST Advisory"],
    experience: 15,
    rating: 4.9,
    reviews: 234,
    certifications: ["ICAI", "AICPA"],
    availability: "Available Today",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
  },
  {
    id: "2",
    name: "Priya Sharma",
    credentials: "CA, MBA",
    specialization: [
      "Investment Advisory",
      "Wealth Management",
      "Financial Planning",
    ],
    experience: 12,
    rating: 4.8,
    reviews: 189,
    certifications: ["ICAI", "CFP"],
    availability: "Available Tomorrow",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    id: "3",
    name: "Anil Desai",
    credentials: "CA, CS",
    specialization: ["Audit & Assurance", "Risk Management", "Compliance"],
    experience: 18,
    rating: 4.9,
    reviews: 312,
    certifications: ["ICAI", "ICSI"],
    availability: "Available Today",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: "4",
    name: "Meera Iyer",
    credentials: "CA, FRM",
    specialization: ["International Taxation", "FEMA", "Transfer Pricing"],
    experience: 14,
    rating: 4.8,
    reviews: 267,
    certifications: ["ICAI", "GARP"],
    availability: "Available This Week",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: "5",
    name: "Vikram Patel",
    credentials: "CA, DISA",
    specialization: ["Startup Advisory", "Fundraising", "Business Valuation"],
    experience: 10,
    rating: 4.7,
    reviews: 156,
    certifications: ["ICAI", "CVA"],
    availability: "Available Today",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
  },
  {
    id: "6",
    name: "Kavita Reddy",
    credentials: "CA, CFA",
    specialization: [
      "Portfolio Management",
      "Equity Research",
      "Retirement Planning",
    ],
    experience: 13,
    rating: 4.9,
    reviews: 198,
    certifications: ["ICAI", "CFA Institute"],
    availability: "Available Tomorrow",
    image:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop",
  },
];

export default function CAConsultSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-navy to-emerald-900 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 -right-20 w-96 h-96 bg-indigo-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-cyan-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-green-100 text-green-700 border border-green-300">
            Expert Consultants
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-4 font-bold">
            Connect with{" "}
            <span className="bg-gradient-to-r from-green-500 to-teal-400 bg-clip-text ">
              Certified Advisors
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from our network of experienced Chartered Accountants
            specializing in various domains. Get personalized consultation
            backed by AI-powered insights.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caProfiles.map((ca) => (
            <div
              key={ca.id}
              className="bg-white border rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 shadow-sm"
            >
              {/* Top section */}
              <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                  <img
                    src={ca.image}
                    alt={ca.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-green-200"
                  />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="mb-1 font-semibold">{ca.name}</h3>
                  <p className="text-sm text-green-600">{ca.credentials}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm">{ca.rating}</span>
                    </div>
                    <span className="text-xs text-gray-500">
                      ({ca.reviews} reviews)
                    </span>
                  </div>
                </div>
              </div>

              {/* Specializations */}
              <div className="mb-4 flex flex-wrap gap-2">
                {ca.specialization.map((spec, idx) => (
                  <Badge
                    key={idx}
                    className="bg-gray-100 text-gray-700 border border-gray-200"
                  >
                    {spec}
                  </Badge>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4" />
                  <span>{ca.experience} years</span>
                </div>
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4" />
                  <span>{ca.certifications.length} certs</span>
                </div>
              </div>

              {/* Availability */}
              <div className="flex items-center gap-2 mb-4 text-sm text-green-600">
                <Calendar className="w-4 h-4" />
                <span>{ca.availability}</span>
              </div>

              {/* CTA */}
              <Button className="w-full bg-green-500 hover:bg-green-600 text-white shadow">
                Book Consultation
              </Button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Can't find the right advisor? Our AI will match you with the perfect
            consultant.
          </p>
          <Button className="border border-green-500 text-green-600 hover:bg-green-50">
            Get AI-Powered Matching
          </Button>
        </div>
      </div>
    </section>
  );
}
