"use client";

import { Sidebar } from "@/components/dashboard/sidebar";
import { LayoutDashboard, Users, UserPlus, FileBarChart, Settings, Upload } from "lucide-react";

export default function HRLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const sidebarItems = [
        { icon: LayoutDashboard, label: "Dashboard", href: "/hr/dashboard" },
        { icon: Users, label: "Candidate Screen", href: "/hr/candidates" }, // Assuming this maps to the main screening list
        { icon: Upload, label: "Bulk Import", href: "/hr/bulk-import" },
        { icon: UserPlus, label: "Talent Pool", href: "/hr/talent-pool" },
        { icon: FileBarChart, label: "Reports", href: "/hr/reports" },
        { icon: Settings, label: "Settings", href: "/hr/settings" },
    ];

    return (
        <div className="flex bg-slate-50 dark:bg-slate-900 min-h-screen">
            <Sidebar items={sidebarItems} title="RecruitPro" userType="hr" />
            <main className="flex-1 ml-64 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
