"use client";

import { HRStats } from "@/components/hr/stats-cards";
import { CandidateTable } from "@/components/hr/candidate-table";
import { Button } from "@/components/ui/button";
import { Download, CheckCircle, SlidersHorizontal, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function HRDashboard() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeSkills, setActiveSkills] = useState<string[]>(["Python", "React"]);
    const [showAdvanced, setShowAdvanced] = useState(true);
    const [isShortlisting, setIsShortlisting] = useState(false);

    const handleRemoveSkill = (skill: string) => {
        setActiveSkills(prev => prev.filter(s => s !== skill));
    };

    const handleClearFilters = () => {
        setActiveSkills([]);
        setShowAdvanced(false);
        setSearchQuery("");
    };

    const handleShortlistSelected = () => {
        setIsShortlisting(true);
        setTimeout(() => {
            setIsShortlisting(false);
            alert("All top matched candidates have been moved to the shortlist!");
        }, 1500);
    };
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Candidate Screening</h1>
                <p className="text-slate-500">Analyze and filter candidates for <span className="font-semibold text-blue-600">Senior Software Engineer</span> position.</p>
            </div>

            <HRStats />

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
                <div className="flex-1 w-full md:w-auto relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                        placeholder="Search by name or skills..."
                        className="pl-10 w-full"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2"><SlidersHorizontal size={16} /> Advanced</Button>
                    <Button
                        className="gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20"
                        onClick={handleShortlistSelected}
                        disabled={isShortlisting}
                    >
                        {isShortlisting ? "Processing..." : <><CheckCircle size={16} /> Shortlist Selected</>}
                    </Button>
                </div>
            </div>

            {/* Filter Tags */}
            <div className="flex gap-2 mb-8 flex-wrap items-center">
                {activeSkills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-200 flex items-center gap-1">
                        {skill} <span className="cursor-pointer hover:text-blue-900 ml-1" onClick={() => handleRemoveSkill(skill)}>×</span>
                    </span>
                ))}

                {showAdvanced && (
                    <>
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium border border-slate-200 flex items-center gap-1">Min Score: 80+</span>
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium border border-slate-200 flex items-center gap-1">Exp: 3+ Years</span>
                    </>
                )}

                {(activeSkills.length > 0 || showAdvanced || searchQuery) && (
                    <button className="text-xs text-blue-600 hover:underline font-medium ml-2" onClick={handleClearFilters}>
                        Clear all filters
                    </button>
                )}
            </div>

            <div className="mb-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Matched Resumes</h2>
                <p className="text-sm text-slate-500">Candidates matching your current criteria</p>
            </div>
            <CandidateTable
                searchQuery={searchQuery}
                filters={{ skills: activeSkills }}
            />
        </div>
    );
}
