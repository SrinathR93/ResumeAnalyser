import { Button } from "@/components/ui/button";
import { Eye, Star } from "lucide-react";

export function CandidateTable() {
    const candidates = [
        { id: 1, name: "Jane Doe", email: "jane.doe@example.com", score: 92, gpa: 3.92, skills: ["Python", "React", "AWS"], exp: "4.5 Years" },
        { id: 2, name: "Alex Smith", email: "a.smith@techflow.io", score: 85, gpa: 3.75, skills: ["Node.js", "Docker"], exp: "3.2 Years" },
        { id: 3, name: "Maria Khan", email: "mkhan@university.edu", score: 72, gpa: 3.95, skills: ["React", "Tailwind", "TypeScript"], exp: "2.0 Years" },
        { id: 4, name: "Robert Johnson", email: "rob.j@webmail.com", score: 88, gpa: 3.60, skills: ["Python", "Django", "PostgreSQL"], exp: "5.0 Years" },
    ];

    return (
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
                        {candidates.map((candidate) => (
                            <tr key={candidate.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                                            {candidate.name.split(' ').map(n => n[0]).join('')}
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
                                        {candidate.skills.map(skill => (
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
                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-yellow-500 hover:bg-yellow-50">
                                            <Star size={16} />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
