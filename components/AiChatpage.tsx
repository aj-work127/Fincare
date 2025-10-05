"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/ScrollArea";
import {
  Send,
  Plus,
  MessageSquare,
  Sparkles,
  Menu,
  Brain,
  ArrowLeft,
} from "lucide-react";

interface AIChatPageProps {
  onNavigateHome: () => void;
}

export function AIChatPage({ onNavigateHome }: AIChatPageProps) {
  const [messages, setMessages] = useState([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your AI Financial Advisor. I can help you with tax planning, investment strategies, and more.",
      timestamp: new Date(),
    },
  ]);

  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      role: "user" as const,
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setLoading(true);

    try {
      const res = await fetch("/api/deepseek", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.content }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant" as const,
          content: data.reply || "Sorry, I couldn’t process that.",
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-border bg-background/70 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Brain className="text-emerald-500 w-5 h-5" />
          <h1 className="font-semibold text-lg">AI Financial Advisor</h1>
        </div>
        <Button
          variant="outline"
          onClick={onNavigateHome}
          className="flex items-center gap-2 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Button>
      </header>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4 md:p-5">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-4 ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {message.role === "assistant" && (
                <div className="w-8 h-8 ai-gradient rounded-lg flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-black" />
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl p-4 ${
                  message.role === "user"
                    ? "bg-emerald text-black ml-auto"
                    : "glass-card"
                }`}
              >
                <div className="whitespace-pre-wrap">{message.content}</div>
                <div className="text-xs mt-2 text-muted-foreground">
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
              {message.role === "user" && (
                <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-sm font-semibold">You</span>
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="w-4 h-4 animate-spin" /> AI is thinking...
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-border p-4 bg-background/50 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Ask me anything about finance, taxes, investments..."
              className="flex-1 bg-muted/50 border-border"
            />
            <Button
              onClick={handleSendMessage}
              className="ai-gradient text-white hover:opacity-90 transition-opacity"
              disabled={!inputValue.trim() || loading}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-2">
            AI Financial Advisor can make mistakes. Verify important info.
          </p>
        </div>
      </div>
    </div>
  );
}
