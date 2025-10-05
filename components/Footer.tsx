import React from "react";
import { Phone, Mail, MapPin, Brain, MessageCircle, Calendar } from "lucide-react";

export function Footer() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-navy to-emerald-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 -right-20 w-96 h-96 bg-indigo-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-cyan-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>
        
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
            <Brain className="w-4 h-4 text-emerald" />
            <span className="text-sm font-medium text-">Start Your AI Journey</span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-black mb-6">
            Let's Build Your Financial Future
            <span className="block mt-2 bg-gradient-to-r from-emerald-400 to-emerald-200 bg-clip-text ">
              Together with AI
            </span>
          </h2>
          
          <p className="text-lg text-black max-w-2xl mx-auto mb-8 leading-relaxed">
            Experience the future of financial planning today. Our AI-powered platform 
            combines cutting-edge technology And Consult to Real CA to accelerate your path to financial freedom.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button 
              className="ai-gradient hover:scale-105 text-white px-8 py-6 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 font-medium flex items-center"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Schedule Free AI Consultation
            </button>
            <button 
              className="glass-card border-2 border-green-600 text-green-600 hover:bg-white/10 hover:scale-105 px-8 py-6 rounded-xl transition-all duration-300 font-medium flex items-center"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Start Talking to AI Advisor
            </button>
          </div>

          {/* Trust indicators */}
          <div className="flex justify-center items-center gap-8 text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              <span>24/7 AI Support</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              <span>Bank-Level Security</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              <span>No Hidden Fees</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 pt-12 border-t border-white/20">
          <div className="text-center group">
            <div className="w-16 h-16 glass-card rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Phone className="w-8 h-8 text-emerald" />
            </div>
            <h3 className="text-xl font-semibold text-black mb-2">Direct Line</h3>
            <p className="text-slate-700 mb-2">999999999</p>
            <p className="text-sm text-emerald">Speak with HelpDesk</p>
          </div>
          
          <div className="text-center group">
            <div className="w-16 h-16 glass-card rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <MessageCircle className="w-8 h-8 text-emerald" />
            </div>
            <h3 className="text-xl font-semibold text-black mb-2">Any Qyerry</h3>
            <p className="text-slate-700 mb-2">fincarequerry@gmail.com</p>
            <p className="text-sm text-emerald">Instant AI responses 24/7</p>
          </div>
          
          <div className="text-center group">
            <div className="w-16 h-16 glass-card rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <MapPin className="w-8 h-8 text-emerald" />
            </div>
            <h3 className="text-xl font-semibold text-black mb-2">Smart Office</h3>
            <p className="text-slate-700 mb-2">Hinjwadi Phase 2<br />PUNE</p>
            <p className="text-sm text-emerald">Book virtual or in-person</p>
          </div>
        </div>

        <div className="text-center mt-12 pt-8 border-t border-white/200">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="w-8 h-8 ai-gradient rounded-full flex items-center justify-center">
              <Brain className="w-4 h-4 text-black" />
            </div>
            <span className="text-slate-800 font-semibold">AI-Powered Financial Advisory</span>
          </div>
          <p className="text-slate-800 text-sm">
            Securities offered through registered representatives. Investment advisory services powered by AI technology. 
            Licensed advisors available for complex decisions.
          </p>
        </div>
      </div>
    </section>
  );
}
