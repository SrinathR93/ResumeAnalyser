"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileText, ChevronRight, Calendar, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function ReportsPage() {
    // Current reports with download links
    const [reports, setReports] = useState([
        { id: 2, name: "Keywords Gap Analysis", date: "Oct 24, 2023", score: null, type: "Specific", fileUrl: "#" },
        { id: 3, name: "Full Analysis Report - V2", date: "Oct 22, 2023", score: 72, type: "Detailed", fileUrl: "#" },
    ]);

    useEffect(() => {
        // Load latest upload from localStorage
        const stored = localStorage.getItem('latest_resume');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                setReports(prev => {
                    if (prev.some(r => r.id === 1)) return prev; // Prevent duplicate keys in strict mode

                    return [
                        {
                            id: 1,
                            name: `Current Analysis: ${parsed.name || 'Resume'}`,
                            date: parsed.date ? parsed.date.split(',')[0] : new Date().toLocaleDateString(),
                            score: parsed.score || 0,
                            type: "Detailed",
                            fileUrl: parsed.reportUrl || parsed.fileUrl || "#",
                            isTxt: !!parsed.reportUrl
                        },
                        ...prev
                    ];
                });
            } catch (e) {
                console.error("Failed to parse latest resume for reports:", e);
            }
        }
    }, []);

    const handleDownload = async (url: string, fileName: string) => {
        if (url === "#" || !url) {
            alert("This is a mock report. Try uploading a new resume to see real download functionality!");
            return;
        }

        try {
            const response = await fetch(url);
            const blob = await response.blob();
            const downloadUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.setAttribute('download', fileName || 'resume_report.pdf');
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(downloadUrl);
        } catch (error) {
            console.error("Download failed", error);
            // Fallback: Just open in new tab if blob fetch fails
            window.open(url, '_blank');
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Analysis Reports</h1>
                    <p className="text-slate-500 mt-1">View and download your analyzed resumes and feedback reports.</p>
                </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3 text-blue-700">
                <AlertCircle className="shrink-0" size={20} />
                <p className="text-sm">
                    Reports are generated automatically after every resume upload. Click the download icon to save the file to your computer.
                </p>
            </div>

            <div className="grid gap-4">
                {reports.map((report, index) => (
                    <Card key={`${report.id}-${index}`} className="hover:border-blue-300 transition-colors cursor-pointer group">
                        <CardContent className="p-6 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <FileText size={24} />
                                </div>
                                <div onClick={() => handleDownload(report.fileUrl, `${report.name}.${(report as any).isTxt ? 'txt' : 'pdf'}`)}>
                                    <h3 className="font-bold text-slate-900 dark:text-white text-lg group-hover:text-blue-600 transition-colors">{report.name}</h3>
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
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDownload(report.fileUrl, `${report.name}.${(report as any).isTxt ? 'txt' : 'pdf'}`);
                                    }}
                                >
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
