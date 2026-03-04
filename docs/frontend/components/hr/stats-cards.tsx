"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Users, FileBarChart, CheckCircle } from "lucide-react";

export function HRStats() {
    const [applicants, setApplicants] = useState(1240);
    const [avgScore, setAvgScore] = useState(78);
    const [shortlisted, setShortlisted] = useState(156);

    // Real-time simulation
    useEffect(() => {
        const interval = setInterval(() => {
            // Occasionally add new applicants
            if (Math.random() > 0.5) {
                setApplicants((prev) => prev + Math.floor(Math.random() * 3));
            }
            // Minor score fluctuation
            if (Math.random() > 0.8) {
                setAvgScore((prev) => Math.min(100, Math.max(0, prev + (Math.random() > 0.5 ? 1 : -1))));
            }
            // Occasionally shortlist
            if (Math.random() > 0.7) {
                setShortlisted((prev) => prev + Math.floor(Math.random() * 2));
            }
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
                <CardContent className="p-6 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500">Total Applicants</p>
                        <div className="flex items-baseline gap-2 mt-1">
                            <h3 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                {applicants.toLocaleString()}
                                <span className="flex h-2 w-2 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                            </h3>
                            <span className="text-xs font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">+12%</span>
                        </div>
                    </div>
                    <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                        <Users size={20} />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardContent className="p-6 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500">Avg. ATS Score</p>
                        <div className="flex items-baseline gap-2 mt-1">
                            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{avgScore}%</h3>
                            <span className="text-xs font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">+5%</span>
                        </div>
                    </div>
                    <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                        <FileBarChart size={20} />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardContent className="p-6 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500">Shortlisted</p>
                        <div className="flex items-baseline gap-2 mt-1">
                            <h3 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                {shortlisted.toLocaleString()}
                                <span className="flex h-2 w-2 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                            </h3>
                            <span className="text-xs font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">+8%</span>
                        </div>
                    </div>
                    <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                        <CheckCircle size={20} />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
