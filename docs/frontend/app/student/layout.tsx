"use client";

import { Sidebar } from "@/components/dashboard/sidebar";
import { LayoutDashboard, UploadCloud, FileBarChart, Settings } from "lucide-react";

export default function StudentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const sidebarItems = [
        { icon: LayoutDashboard, label: "Dashboard", href: "/student/dashboard" },
        { icon: UploadCloud, label: "Upload", href: "/student/upload" },
        { icon: FileBarChart, label: "Reports", href: "/student/reports" },
        { icon: Settings, label: "Settings", href: "/student/settings" },
    ];

    return (
        <div className="flex bg-slate-50 dark:bg-slate-900 min-h-screen">
            <Sidebar items={sidebarItems} title="Student Portal" userType="student" />
            <main className="flex-1 ml-64 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
