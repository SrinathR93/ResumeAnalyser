"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { FileText, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarItem {
    icon: LucideIcon;
    label: string;
    href: string;
}

interface SidebarProps {
    items: SidebarItem[];
    title: string;
    userType: "student" | "hr";
}

export function Sidebar({ items, title, userType }: SidebarProps) {
    const pathname = usePathname();

    return (
        <div className="w-64 border-r bg-white dark:bg-slate-950 h-screen flex flex-col fixed left-0 top-0">
            <div className="p-6 border-b">
                <div className="flex items-center gap-2 font-bold text-lg text-slate-900 dark:text-white">
                    <div className="bg-blue-600 p-1.5 rounded-md text-white">
                        <FileText size={18} />
                    </div>
                    <span>{title}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1 pl-9">Resume Analyser</p>
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {items.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-300"
                            )}
                        >
                            <item.icon size={18} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t">
                <div className="flex items-center gap-3 px-3 py-3 mb-2">
                    <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center">
                        {/* Avatar Placeholder */}
                        <span className="text-xs font-bold text-slate-600">
                            {userType === 'student' ? 'AJ' : 'RA'}
                        </span>
                    </div>
                    <div className="text-sm">
                        <p className="font-medium text-slate-900 dark:text-white">
                            {userType === 'student' ? 'Alex Johnson' : 'Recruit Admin'}
                        </p>
                        <p className="text-xs text-slate-500">
                            {userType === 'student' ? 'Computer Science' : 'HR Admin Panel'}
                        </p>
                    </div>
                </div>
                <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50" asChild>
                    <Link href="/api/auth/signout">
                        <LogOut size={18} className="mr-2" />
                        Sign Out
                    </Link>
                </Button>
            </div>
        </div>
    );
}
