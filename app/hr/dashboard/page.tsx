"use client";

import { HRStats } from "@/components/hr/stats-cards";
import { CandidateTable } from "@/components/hr/candidate-table";
import { Button } from "@/components/ui/button";
import { Download, CheckCircle, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function HRDashboard() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Candidate Screening</h1>
                <p className="text-slate-500">Analyze and filter candidates for <span className="font-semibold text-blue-600">Senior Software Engineer</span> position.</p>
            </div>

            <HRStats />

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
                <div className="flex-1 w-full md:w-auto relative">
                    <Input placeholder="Search by name, skills, or university..." className="pl-10 w-full" />
                    <div className="absolute left-3 top-3 text-slate-400">
                        {/* Search icon placeholder, already used inside input actually or just add padding */}
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2"><SlidersHorizontal size={16} /> Advanced</Button>
                    <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20">
                        <CheckCircle size={16} /> Shortlist Selected
                    </Button>
                </div>
            </div>

            {/* Filter Tags simulation */}
            <div className="flex gap-2 mb-6 flex-wrap">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-200 flex items-center gap-1">Python <span className="cursor-pointer hover:text-blue-900">×</span></span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-200 flex items-center gap-1">React <span className="cursor-pointer hover:text-blue-900">×</span></span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium border border-slate-200">Min Score: 80+</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium border border-slate-200">Exp: 3+ Years</span>
                <button className="text-xs text-blue-600 hover:underline font-medium ml-2">Clear all filters</button>
            </div>

            <CandidateTable />
        </div>
    );
}
