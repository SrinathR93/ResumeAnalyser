"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

export function Navbar() {
    return (
        <nav className="border-b bg-white dark:bg-slate-950 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                    <div className="bg-blue-600 p-1.5 rounded-md text-white">
                        <FileText size={20} />
                    </div>
                    <span>Resume Analyser</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
                    <Link href="#" className="hover:text-blue-600 transition-colors">About</Link>
                    <Link href="#" className="hover:text-blue-600 transition-colors">Features</Link>
                    <Link href="#" className="hover:text-blue-600 transition-colors">Contact</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/login/hr" className="text-sm font-medium text-slate-600 hover:text-blue-600 hidden sm:block">
                        HR Portal
                    </Link>
                    <Button asChild className="bg-blue-600 hover:bg-blue-700">
                        <Link href="/login">Get Started</Link>
                    </Button>
                </div>
            </div>
        </nav>
    );
}
