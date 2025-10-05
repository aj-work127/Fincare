"use client"
import { AIChatPage } from "@/components/AiChatpage";

export default function ChatPage() {
  const handleNavigateHome = () => {
    // Example: navigate back to homepage
    window.location.href = "/";
  };

  return <AIChatPage onNavigateHome={handleNavigateHome} />;
}
