"use client";

import { CandidateTable } from "@/components/hr/candidate-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Filter, SlidersHorizontal, ChevronDown } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React, { useState } from 'react';
import { Loader2 } from "lucide-react";

export default function HRCandidatesPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [isAutoScreening, setIsAutoScreening] = useState(false);
    const [isAddingCandidate, setIsAddingCandidate] = useState(false);
    const [refreshTableTrigger, setRefreshTableTrigger] = useState(0);

    // Filter State
    const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({
        position: ["Senior Software Engineer"],
        experience: ["3-5 Years"],
        skills: ["React"]
    });

    const toggleFilter = (category: string, value: string) => {
        setActiveFilters(prev => {
            const current = prev[category] || [];
            if (current.includes(value)) {
                return { ...prev, [category]: current.filter(v => v !== value) };
            } else {
                return { ...prev, [category]: [...current, value] };
            }
        });
    };

    const handleAutoScreen = () => {
        setIsAutoScreening(true);
        setTimeout(() => {
            setIsAutoScreening(false);
            alert("Auto-screening complete! Resumes have been evaluated.");
        }, 2000);
    };
    return (
        <div className="flex h-[calc(100vh-8rem)]">
            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 pr-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Candidate Screening</h1>
                        <p className="text-slate-500">Review and shortlist applicants for open positions.</p>
                    </div>
                    <div className="flex gap-2">
                        <div className="flex gap-2">
                            <Button
                                onClick={async () => {
                                    setIsAddingCandidate(true);
                                    try {
                                        const { addCandidate } = await import('@/lib/api');
                                        const newCandidate = {
                                            name: `New Candidate ${Math.floor(Math.random() * 1000)}`,
                                            email: `new.candidate${Math.floor(Math.random() * 1000)}@example.com`,
                                            gpa: (Math.random() * 1.5 + 2.5).toFixed(1), // Random GPA between 2.5 and 4.0
                                            skills: ["JavaScript", "React", "Node.js"].sort(() => 0.5 - Math.random()).slice(0, 2),
                                            exp: `${Math.floor(Math.random() * 5)} Years`
                                        };
                                        await addCandidate(newCandidate);
                                        setRefreshTableTrigger(prev => prev + 1);
                                    } catch (err) {
                                        console.error(err);
                                    } finally {
                                        setIsAddingCandidate(false);
                                    }
                                }}
                                variant="outline"
                                className="gap-2"
                                disabled={isAddingCandidate}
                            >
                                {isAddingCandidate ? <Loader2 className="h-4 w-4 animate-spin" /> : "+"} Add Test Candidate
                            </Button>
                        </div>
                        <Button
                            className="gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20"
                            onClick={handleAutoScreen}
                            disabled={isAutoScreening}
                        >
                            {isAutoScreening ? "Screening..." : "Auto-Screen"}
                        </Button>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-lg border p-4 mb-4 flex gap-4 items-center">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Search candidates..."
                            className="pl-9 bg-slate-50 border-transparent focus:bg-white transition-colors"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="gap-2 md:hidden">
                                    <Filter size={16} /> Filters
                                </Button>
                            </SheetTrigger>
                            <SheetContent>
                                <SheetHeader>
                                    <SheetTitle>Filters</SheetTitle>
                                    <SheetDescription>Refine your candidate search</SheetDescription>
                                </SheetHeader>
                                {/* Mobile Filter Content would go here */}
                                <div className="mt-6 space-y-6">
                                    {/* Reusing the same filter components as sidebar */}
                                    <FilterSection title="Status">
                                        <FilterCheckbox label="New" count={45} />
                                        <FilterCheckbox label="Reviewing" count={12} />
                                        <FilterCheckbox label="Shortlisted" count={8} />
                                        <FilterCheckbox label="Rejected" count={156} />
                                    </FilterSection>
                                </div>
                            </SheetContent>
                        </Sheet>
                        <Button variant="outline" className="gap-2 hidden md:flex">
                            <SlidersHorizontal size={16} /> Presets <ChevronDown size={14} />
                        </Button>
                    </div>
                </div>

                <div className="flex-1 overflow-auto rounded-lg border bg-white dark:bg-slate-900">
                    <CandidateTable
                        searchQuery={searchQuery}
                        filters={activeFilters}
                        refreshTrigger={refreshTableTrigger}
                    />
                </div>
            </div>

            {/* Sidebar Filters (Desktop) */}
            <div className="w-64 border-l pl-6 hidden md:block overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-slate-900">Filters</h3>
                    <button onClick={() => setActiveFilters({})} className="text-xs text-blue-600 font-medium hover:underline">Reset</button>
                </div>

                <div className="space-y-6">
                    <FilterSection title="Job Position">
                        <FilterCheckbox label="Senior Software Engineer" count={124} checked={activeFilters['position']?.includes('Senior Software Engineer')} onChange={() => toggleFilter('position', 'Senior Software Engineer')} />
                        <FilterCheckbox label="Product Manager" count={45} checked={activeFilters['position']?.includes('Product Manager')} onChange={() => toggleFilter('position', 'Product Manager')} />
                        <FilterCheckbox label="UX Designer" count={32} checked={activeFilters['position']?.includes('UX Designer')} onChange={() => toggleFilter('position', 'UX Designer')} />
                    </FilterSection>

                    <FilterSection title="Experience">
                        <FilterCheckbox label="0-2 Years" count={56} checked={activeFilters['experience']?.includes('0-2 Years')} onChange={() => toggleFilter('experience', '0-2 Years')} />
                        <FilterCheckbox label="3-5 Years" count={89} checked={activeFilters['experience']?.includes('3-5 Years')} onChange={() => toggleFilter('experience', '3-5 Years')} />
                        <FilterCheckbox label="5-8 Years" count={42} checked={activeFilters['experience']?.includes('5-8 Years')} onChange={() => toggleFilter('experience', '5-8 Years')} />
                        <FilterCheckbox label="8+ Years" count={15} checked={activeFilters['experience']?.includes('8+ Years')} onChange={() => toggleFilter('experience', '8+ Years')} />
                    </FilterSection>

                    <FilterSection title="Skills">
                        <FilterCheckbox label="React" count={112} checked={activeFilters['skills']?.includes('React')} onChange={() => toggleFilter('skills', 'React')} />
                        <FilterCheckbox label="Node.js" count={85} checked={activeFilters['skills']?.includes('Node.js')} onChange={() => toggleFilter('skills', 'Node.js')} />
                        <FilterCheckbox label="Python" count={64} checked={activeFilters['skills']?.includes('Python')} onChange={() => toggleFilter('skills', 'Python')} />
                        <FilterCheckbox label="AWS" count={48} checked={activeFilters['skills']?.includes('AWS')} onChange={() => toggleFilter('skills', 'AWS')} />
                    </FilterSection>

                    <FilterSection title="Education">
                        <FilterCheckbox label="Bachelors" count={156} checked={activeFilters['education']?.includes('Bachelors')} onChange={() => toggleFilter('education', 'Bachelors')} />
                        <FilterCheckbox label="Masters" count={84} checked={activeFilters['education']?.includes('Masters')} onChange={() => toggleFilter('education', 'Masters')} />
                        <FilterCheckbox label="PhD" count={12} checked={activeFilters['education']?.includes('PhD')} onChange={() => toggleFilter('education', 'PhD')} />
                    </FilterSection>

                    <FilterSection title="ATS Score">
                        <div className="px-2">
                            {/* Simple range slider simulation */}
                            <div className="h-1 bg-slate-200 rounded-full mb-4 relative">
                                <div className="absolute left-1/4 right-1/4 h-full bg-blue-600 rounded-full"></div>
                                <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-blue-600 rounded-full shadow cursor-pointer"></div>
                                <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-blue-600 rounded-full shadow cursor-pointer"></div>
                            </div>
                            <div className="flex justify-between text-xs text-slate-500">
                                <span>25%</span>
                                <span>75%</span>
                            </div>
                        </div>
                    </FilterSection>
                </div>
            </div>
        </div>
    );
}

function FilterSection({ title, children }: { title: string, children: React.ReactNode }) {
    return (
        <div className="space-y-3">
            <h4 className="text-sm font-medium text-slate-900 border-b pb-2">{title}</h4>
            <div className="space-y-2">
                {children}
            </div>
        </div>
    )
}

function FilterCheckbox({ label, count, checked, onChange }: { label: string, count?: number, checked?: boolean, onChange?: (checked: boolean) => void }) {
    return (
        <label className="flex items-center gap-2 cursor-pointer group">
            <Checkbox id={label} checked={checked} onChange={(e) => onChange?.(e.target.checked)} className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600" />
            <span className={`text-sm flex-1 ${checked ? 'text-slate-900 font-medium' : 'text-slate-600 group-hover:text-slate-900'}`}>{label}</span>
            {count && <span className="text-xs text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">{count}</span>}
        </label>
    )
}
