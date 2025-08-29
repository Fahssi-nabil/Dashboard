"use client";
import { useState } from "react";
import Header from "./_Components/Header";
import Sidebar from "./_Components/Sidebar";
import { SheetDemo } from "./_Components/Sheet";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar ثابت */}
      <Sidebar isOpen={isSidebarOpen} />

      {/* Content area */}
      <div className="flex-1">
        {/* Header full width ديال content area */}
        <Header toggleSidebar={toggleSidebar}  />

        {/* Content */}
        <main className="flex-1 p-5">{children}</main>
      </div>
    </div>
  );
}
