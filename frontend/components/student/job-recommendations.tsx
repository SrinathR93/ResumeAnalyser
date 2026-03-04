"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
// Badge import removed
import { Building2, MapPin, DollarSign, Briefcase, Download, ExternalLink, RefreshCw, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";

// Mock data for jobs
const MOCK_JOBS = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "TechNova Solutions",
        location: "San Francisco, CA",
        salary: "$100k - $130k",
        type: "Full-time",
        level: "Entry/Mid",
        matchScore: 95,
        matchedSkills: ["React", "TypeScript", "Tailwind CSS"],
        logoColor: "bg-blue-100 text-blue-600"
    },
    {
        id: 2,
        title: "Full Stack Engineer",
        company: "Innovate AI",
        location: "Remote",
        salary: "$110k - $140k",
        type: "Full-time",
        level: "Entry Level",
        matchScore: 88,
        matchedSkills: ["Node.js", "React", "PostgreSQL"],
        logoColor: "bg-purple-100 text-purple-600"
    },
    {
        id: 3,
        title: "UI/UX Designer",
        company: "Creative Studio",
        location: "New York, NY",
        salary: "$90k - $120k",
        type: "Contract",
        level: "Mid Level",
        matchScore: 82,
        matchedSkills: ["Figma", "UI Design", "Prototyping"],
        logoColor: "bg-pink-100 text-pink-600"
    },
    {
        id: 4,
        title: "Backend Reviewer",
        company: "CodeSecure",
        location: "Austin, TX",
        salary: "$105k - $135k",
        type: "Full-time",
        level: "Senior",
        matchScore: 78,
        matchedSkills: ["Python", "Django", "Security"],
        logoColor: "bg-green-100 text-green-600"
    }
];

interface JobRecommendationsProps {
    onApply?: (job: any) => void;
    userSkills?: string[];
}

export function JobRecommendations({ onApply, userSkills = [] }: JobRecommendationsProps) {
    const [jobs, setJobs] = useState<any[]>(MOCK_JOBS);
    const [isLoading, setIsLoading] = useState(false);
    const [appliedJobIds, setAppliedJobIds] = useState<(string | number)[]>([]);
    const [isApplying, setIsApplying] = useState<string | number | null>(null);

    useEffect(() => {
        loadRecommendedJobs();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userSkills]);

    const loadRecommendedJobs = async () => {
        setIsLoading(true);
        try {
            const { fetchRecommendedJobs } = await import('@/lib/api');
            const data = await fetchRecommendedJobs(userSkills);
            setJobs(data);
        } catch (error) {
            console.error("Failed to fetch recommended jobs:", error);
            // Fallback to MOCK_JOBS in case of error
            setJobs(MOCK_JOBS);
        } finally {
            setIsLoading(false);
        }
    };

    const refreshJobs = () => {
        loadRecommendedJobs();
    };

    const handleApply = (jobId: string | number) => {
        if (appliedJobIds.includes(jobId)) return;

        setIsApplying(jobId);

        // Simulate network delay
        setTimeout(() => {
            setAppliedJobIds(prev => [...prev, jobId]);
            setIsApplying(null);

            if (onApply) {
                const job = jobs.find(j => j.id === jobId);
                if (job) onApply(job);
            }
        }, 1200);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Recommended Jobs</h3>
                <Button variant="ghost" size="sm" onClick={refreshJobs} disabled={isLoading} className="gap-2">
                    <RefreshCw size={14} className={isLoading ? "animate-spin" : ""} />
                    Refresh Matches
                </Button>
            </div>

            <div className="grid gap-4">
                {jobs.slice(0, 3).map((job) => {
                    const isApplied = appliedJobIds.includes(job.id);
                    const isApplyingThis = isApplying === job.id;

                    return (
                        <Card key={job.id} className="border shadow-sm bg-white dark:bg-slate-900 overflow-hidden hover:shadow-md transition-shadow">
                            <CardContent className="p-0">
                                <div className="p-6">
                                    <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                                        <div className="flex gap-4">
                                            <div className={`h-12 w-12 rounded-lg flex items-center justify-center shrink-0 ${job.logoColor}`}>
                                                <Building2 size={24} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg text-slate-900 dark:text-white hover:text-blue-600 cursor-pointer transition-colors">
                                                    {job.title}
                                                </h3>
                                                <p className="text-slate-500 font-medium">{job.company}</p>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-semibold text-slate-500">Resume Match:</span>
                                                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${job.matchScore >= 90 ? 'bg-green-100 text-green-700' :
                                                    job.matchScore >= 80 ? 'bg-blue-100 text-blue-700' :
                                                        'bg-amber-100 text-amber-700'
                                                    }`}>
                                                    {job.matchScore}%
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <MapPin size={16} className="text-slate-400" />
                                            <span>{job.location}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <DollarSign size={16} className="text-slate-400" />
                                            <span>{job.salary}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <Briefcase size={16} className="text-slate-400" />
                                            <span>{job.type}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <Building2 size={16} className="text-slate-400" />
                                            <span>{job.level}</span>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {job.matchedSkills.map((skill: string) => (
                                            <span key={skill} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded border border-slate-200">
                                                {skill}
                                            </span>
                                        ))}
                                        <span className="text-xs text-slate-400 px-2 py-1">+2 more</span>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t gap-4">
                                        <p className="text-sm text-slate-500 hidden md:block">
                                            {isApplied ? (
                                                <span className="text-green-600 font-medium flex items-center gap-1">
                                                    <CheckCircle2 size={14} /> Application sent successfully!
                                                </span>
                                            ) : (
                                                job.matchScore >= 90
                                                    ? "Your profile is a strong match for this role!"
                                                    : "You match most requirements for this position."
                                            )}
                                        </p>
                                        <div className="flex gap-2 w-full md:w-auto">
                                            <Button variant="outline" className="flex-1 md:flex-none">
                                                Save
                                            </Button>
                                            <Button
                                                className={cn(
                                                    "flex-1 md:flex-none gap-2 transition-all",
                                                    isApplied
                                                        ? "bg-green-600 hover:bg-green-700 text-white"
                                                        : "bg-blue-600 hover:bg-blue-700"
                                                )}
                                                disabled={isApplied || isApplyingThis}
                                                onClick={() => handleApply(job.id)}
                                            >
                                                {isApplyingThis ? (
                                                    <>
                                                        <RefreshCw size={14} className="animate-spin" /> Applying...
                                                    </>
                                                ) : isApplied ? (
                                                    <>
                                                        <CheckCircle2 size={14} /> Applied
                                                    </>
                                                ) : (
                                                    <>
                                                        Apply Now <ExternalLink size={14} />
                                                    </>
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="text-center pt-2">
                <Button variant="link" className="text-blue-600">View All 15 Matches</Button>
            </div>
        </div>
    );
}
