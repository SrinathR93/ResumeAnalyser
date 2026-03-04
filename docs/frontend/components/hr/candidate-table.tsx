import { Button } from "@/components/ui/button";
import { Eye, Star, UserCheck, Trash2 } from "lucide-react";
import React, { useState, useEffect } from "react";

interface CandidateTableProps {
    searchQuery?: string;
    filters?: Record<string, string[]>;
    refreshTrigger?: number;
}

export function CandidateTable({ searchQuery = "", filters = {}, refreshTrigger = 0 }: CandidateTableProps) {
    const [candidates, setCandidates] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
    const [activeTab, setActiveTab] = useState<"all" | "shortlisted">("all");

    useEffect(() => {
        const loadCandidates = async () => {
            // In a real app we would use the API, but for this specific demo we'll use the API we just created
            try {
                // Dynamically import to avoid server-side issues if this runs in a server component context (though it's client-side)
                const { fetchCandidates } = await import("@/lib/api");
                const data = await fetchCandidates();
                setCandidates(data);
                // Pre-shortlist one for demo purposes if we have data
                if (data.length > 0) {
                    setShortlistedIds([data[0].id]);
                }
            } catch (error) {
                console.error("Failed to load candidates", error);
            } finally {
                setLoading(false);
            }
        };
        loadCandidates();
    }, [refreshTrigger]);

    const toggleShortlist = (id: string) => {
        setShortlistedIds(prev =>
            prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
        );
    };

    const deleteCandidate = (id: string) => {
        setCandidates(prev => prev.filter(c => c.id !== id));
        setShortlistedIds(prev => prev.filter(cId => cId !== id));
    };

    const displayedCandidates = candidates.filter(candidate => {
        const matchesTab = activeTab === "all" ? true : shortlistedIds.includes(candidate.id);

        let matchesSearch = true;
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            matchesSearch = candidate.name.toLowerCase().includes(q) ||
                candidate.skills.some((s: string) => s.toLowerCase().includes(q));
        }

        let matchesFilterSkills = true;
        if (filters.skills && filters.skills.length > 0) {
            matchesFilterSkills = candidate.skills.some((skill: string) => filters.skills.includes(skill));
        }

        return matchesTab && matchesSearch && matchesFilterSkills;
    });

    if (loading) {
        return <div className="p-8 text-center text-slate-500">Loading candidates...</div>;
    }

    return (
        <div className="space-y-4">
            <div className="flex border-b">
                <button
                    className={`px-4 py-2 font-medium text-sm transition-colors ${activeTab === "all" ? "border-b-2 border-blue-600 text-blue-600" : "text-slate-500 hover:text-slate-700"}`}
                    onClick={() => setActiveTab("all")}
                >
                    All Matched ({candidates.length})
                </button>
                <button
                    className={`px-4 py-2 font-medium text-sm transition-colors flex items-center gap-2 ${activeTab === "shortlisted" ? "border-b-2 border-blue-600 text-blue-600" : "text-slate-500 hover:text-slate-700"}`}
                    onClick={() => setActiveTab("shortlisted")}
                >
                    <UserCheck size={16} />
                    Shortlisted ({shortlistedIds.length})
                </button>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-lg border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase font-medium text-slate-500 border-b">
                            <tr>
                                <th className="px-6 py-4">Candidate Name</th>
                                <th className="px-6 py-4">ATS Score</th>
                                <th className="px-6 py-4">GPA</th>
                                <th className="px-6 py-4">Top Skills</th>
                                <th className="px-6 py-4">Experience</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {displayedCandidates.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                                        {activeTab === "shortlisted" ? "No candidates have been shortlisted yet." : "No candidates found."}
                                    </td>
                                </tr>
                            ) : (
                                displayedCandidates.map((candidate) => (
                                    <tr key={candidate.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                                                    {candidate.name.split(' ').map((n: string) => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <div className="font-medium text-slate-900 dark:text-white">{candidate.name}</div>
                                                    <div className="text-xs text-slate-500">{candidate.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                    <div className="h-full bg-green-500 rounded-full" style={{ width: `${candidate.score}%` }} />
                                                </div>
                                                <span className={`font-bold ${candidate.score > 80 ? 'text-green-600' : 'text-amber-500'}`}>{candidate.score}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">{candidate.gpa}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-1 flex-wrap">
                                                {candidate.skills.map((skill: string) => (
                                                    <span key={skill} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-medium border border-slate-200">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">{candidate.exp}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button size="icon" variant="ghost" className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                                                    <Eye size={16} />
                                                </Button>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    className={`h-8 w-8 transition-colors ${shortlistedIds.includes(candidate.id) ? 'text-yellow-500 bg-yellow-50 hover:bg-yellow-100' : 'text-slate-400 hover:text-yellow-500 hover:bg-yellow-50'}`}
                                                    onClick={() => toggleShortlist(candidate.id)}
                                                    title={shortlistedIds.includes(candidate.id) ? "Remove from shortlist" : "Add to shortlist"}
                                                >
                                                    <Star size={16} fill={shortlistedIds.includes(candidate.id) ? "currentColor" : "none"} />
                                                </Button>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    className="h-8 w-8 text-red-400 hover:text-red-600 hover:bg-red-50"
                                                    onClick={() => deleteCandidate(candidate.id)}
                                                    title="Delete candidate"
                                                >
                                                    <Trash2 size={16} />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
