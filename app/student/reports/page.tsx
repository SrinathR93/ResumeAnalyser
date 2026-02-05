"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileText, ChevronRight, Calendar } from "lucide-react";

export default function ReportsPage() {
    const reports = [
        { id: 1, name: "Full Analysis Report - V3", date: "Oct 24, 2023", score: 88, type: "Detailed" },
        { id: 2, name: "Keywords Gap Analysis", date: "Oct 24, 2023", score: null, type: "Specific" },
        { id: 3, name: "Full Analysis Report - V2", date: "Oct 22, 2023", score: 72, type: "Detailed" },
        { id: 4, name: "Formatting Check", date: "Oct 20, 2023", score: 65, type: "Specific" },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Analysis Reports</h1>
                    <p className="text-slate-500 mt-1">View and download detailed insights from past resume scans.</p>
                </div>
            </div>

            <div className="grid gap-4">
                {reports.map((report) => (
                    <Card key={report.id} className="hover:border-blue-300 transition-colors cursor-pointer group">
                        <CardContent className="p-6 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <FileText size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white text-lg">{report.name}</h3>
                                    <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={14} />
                                            <span>{report.date}</span>
                                        </div>
                                        <span>•</span>
                                        <span>{report.type} Report</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                {report.score && (
                                    <div className="text-right">
                                        <span className="block text-xs text-slate-400 uppercase font-bold">Score</span>
                                        <span className={`text-xl font-bold ${report.score >= 80 ? 'text-green-600' : 'text-amber-600'}`}>
                                            {report.score}
                                        </span>
                                    </div>
                                )}
                                <Button variant="outline" size="icon">
                                    <Download size={18} />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
