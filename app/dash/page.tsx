"use client"


import { Dashboard } from "@/components/Dashboard";

export default function dash() {
  const handleNavigateHome = () => {
    // Example: navigate back to homepage
    window.location.href = "/";
  };

  return <Dashboard onNavigateHome={handleNavigateHome} />;
}
