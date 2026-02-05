"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Mail, MoreHorizontal, UserPlus } from "lucide-react";

export default function HRTalentPoolPage() {
    const talentPool = [
        { id: 1, name: "David Kim", role: "Frontend Developer", location: "San Francisco, CA", skills: ["React", "TypeScript", "Tailwind"], source: "LinkedIn", date: "2 days ago" },
        { id: 2, name: "Sarah Jenkins", role: "Product Manager", location: "New York, NY", skills: ["Agile", "JIRA", "Roadmapping"], source: "Referral", date: "1 week ago" },
        { id: 3, name: "Michael Chen", role: "Backend Engineer", location: "Remote", skills: ["Node.js", "PostgreSQL", "AWS"], source: "Career Page", date: "3 days ago" },
        { id: 4, name: "Jessica Wu", role: "UX Designer", location: "Seattle, WA", skills: ["Figma", "User Research", "Prototyping"], source: "Dribbble", date: "5 days ago" },
        { id: 5, name: "James Wilson", role: "DevOps Engineer", location: "Austin, TX", skills: ["Docker", "Kubernetes", "CI/CD"], source: "LinkedIn", date: "1 day ago" },
        { id: 6, name: "Anita Patel", role: "Data Scientist", location: "Boston, MA", skills: ["Python", "TensorFlow", "SQL"], source: "University", date: "2 weeks ago" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Talent Pool</h1>
                    <p className="text-slate-500">Manage and nurture potential candidates for future roles.</p>
                </div>
                <div className="flex gap-2">
                    <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20">
                        <UserPlus size={16} /> Add Candidate
                    </Button>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input placeholder="Search talent by name, skills, or role..." className="pl-9" />
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <Filter size={16} /> Filters
                    </Button>
                    <Button variant="outline" className="gap-2">
                        Sort By: Newest
                    </Button>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {talentPool.map((candidate) => (
                    <div key={candidate.id} className="bg-white dark:bg-slate-900 rounded-lg border p-6 hover:shadow-md transition-shadow group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="h-12 w-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
                                {candidate.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                                <MoreHorizontal size={16} />
                            </Button>
                        </div>

                        <div className="mb-4">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{candidate.name}</h3>
                            <p className="text-sm font-medium text-slate-700">{candidate.role}</p>
                            <p className="text-xs text-slate-500 mt-1">{candidate.location}</p>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                            {candidate.skills.map(skill => (
                                <span key={skill} className="px-2 py-1 bg-slate-50 text-slate-600 rounded text-xs border">
                                    {skill}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t text-xs text-slate-500">
                            <span className="bg-slate-100 px-2 py-0.5 rounded-full">Source: {candidate.source}</span>
                            <span>{candidate.date}</span>
                        </div>

                        <div className="mt-4 flex gap-2">
                            <Button variant="outline" className="flex-1 text-xs h-8">View Profile</Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 border text-slate-400 hover:text-blue-600 hover:bg-blue-50">
                                <Mail size={14} />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex justify-center mt-8">
                <Button variant="outline" className="text-slate-500">Load More Candidates</Button>
            </div>
        </div>
    );
}
