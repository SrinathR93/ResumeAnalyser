"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ATSScoreRing } from "@/components/student/ats-score-ring";
import { ResumeUpload } from "@/components/student/resume-upload";
import { JobRecommendations } from "@/components/student/job-recommendations";
import { Download, AlertTriangle, Info, Lightbulb, FileText, Building2 } from "lucide-react";

import { useState } from "react";
import { type Improvement } from "@/components/student/resume-upload";

import { fetchCandidates } from "@/lib/api";
import { useEffect } from "react";

export default function StudentDashboard() {
    const [atsScore, setAtsScore] = useState(75);
    const [improvements, setImprovements] = useState<Improvement[]>([
        { title: "Missing Section", description: "Certifications section was not found. Adding industry-relevant certs increases visibility.", type: "critical" },
        { title: "Contact Info", description: "Missing GitHub/Portfolio link. Recruiter feedback suggests adding a live work link.", type: "warning" },
        { title: "Formatting Tip", description: "Avoid using complex multi-column layouts; they can confuse older ATS parsers.", type: "info" },
    ]);

    const [uploadHistory, setUploadHistory] = useState<{ name: string, date: string, score: number, fileUrl?: string, reportUrl?: string }[]>([
        { name: "Resume_v1.pdf", date: "Oct 24, 2025, 10:30 AM", score: 72 },
        { name: "Resume_Final.docx", date: "Nov 02, 2025, 2:15 PM", score: 75 }
    ]);

    const [appliedJobs, setAppliedJobs] = useState<any[]>([]);
    const [latestFileUrl, setLatestFileUrl] = useState<string | null>(null);
    const [latestReportUrl, setLatestReportUrl] = useState<string | null>(null);
    const [userSkills, setUserSkills] = useState<string[]>([]);

    useEffect(() => {
        const loadData = async () => {
            try {
                const candidates = await fetchCandidates();
                if (candidates && candidates.length > 0) {
                    const latest = candidates[candidates.length - 1];
                    if (latest.score) {
                        setAtsScore(latest.score);
                    }
                }
            } catch (error) {
                console.error("Failed to load ATS score", error);
            }
        };
        loadData();

        // Load latest upload from localStorage if available
        const stored = localStorage.getItem('latest_resume');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                setLatestFileUrl(parsed.fileUrl);
                setLatestReportUrl(parsed.reportUrl || parsed.fileUrl);
                if (parsed.skills) {
                    setUserSkills(parsed.skills);
                }
            } catch (e) { }
        }
    }, []);

    const handleDownload = async (url: string, fileName: string) => {
        if (!url || url === "#") {
            alert("Download link not available for this record.");
            return;
        }
        try {
            const response = await fetch(url);
            const blob = await response.blob();
            const downloadUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (e) {
            window.open(url, '_blank');
        }
    };

    const handleUploadComplete = (newScore: number, newImprovements: Improvement[], fileName: string, fileUrl?: string, skills?: string[], reportUrl?: string) => {
        setAtsScore(newScore);
        setImprovements(newImprovements);
        if (fileUrl) setLatestFileUrl(fileUrl);
        if (reportUrl) setLatestReportUrl(reportUrl);
        if (skills) setUserSkills(skills);

        const newUpload = {
            name: fileName,
            date: new Date().toLocaleString(),
            score: newScore,
            fileUrl: fileUrl,
            reportUrl: reportUrl,
            skills: skills || []
        };

        // Cache for cross-page persistence
        localStorage.setItem('latest_resume', JSON.stringify(newUpload));

        setUploadHistory(prev => [newUpload, ...prev]);
    };

    const handleJobApply = (job: any) => {
        setAppliedJobs(prev => [{
            ...job,
            appliedDate: new Date().toLocaleDateString() + ", " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }, ...prev]);
    };

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Resume Analysis</h1>
                    <p className="text-slate-500 mt-1">Upload and optimize your resume for ATS systems</p>
                </div>
                <Button
                    className="bg-blue-600 hover:bg-blue-700"
                    disabled={!latestReportUrl}
                    onClick={() => handleDownload(latestReportUrl!, "ATS_Analysis_Report.txt")}
                >
                    <Download className="mr-2 h-4 w-4" /> Download Report
                </Button>
            </div>

            <ResumeUpload onUploadComplete={handleUploadComplete} />

            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Analysis Results</h2>

            <div className="flex justify-center">
                <Card className="border-0 shadow-sm bg-white w-full max-w-md">
                    <CardHeader>
                        <CardTitle className="text-center">ATS Score</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center">
                        <ATSScoreRing score={atsScore} />
                        <p className="text-center text-sm text-slate-600 mt-6 max-w-xs">
                            Your resume is looking <span className="font-bold text-blue-600">Good</span>. Keep optimizing to reach the top percentile.
                        </p>
                    </CardContent>
                </Card>
            </div>

            <Card className="border-0 shadow-sm bg-white">
                <CardHeader>
                    <div className="flex items-center gap-2 text-amber-600">
                        <AlertTriangle className="h-5 w-5" />
                        <span className="font-bold">Critical Improvements Needed</span>
                    </div>
                </CardHeader>
                <CardContent className="grid md:grid-cols-3 gap-4">
                    {improvements.map((item, index) => (
                        <div key={index} className={`p-4 rounded-lg flex gap-3 ${item.type === 'critical' ? 'bg-red-50' :
                            item.type === 'warning' ? 'bg-amber-50' : 'bg-blue-50'
                            }`}>
                            <div className={`mt-0.5 ${item.type === 'critical' ? 'text-red-500' :
                                item.type === 'warning' ? 'text-amber-500' : 'text-blue-500'
                                }`}>
                                {item.type === 'critical' ? <AlertTriangle size={16} /> :
                                    item.type === 'warning' ? <Info size={16} /> : <Lightbulb size={16} />}
                            </div>
                            <div>
                                <h4 className={`text-sm font-bold mb-1 ${item.type === 'critical' ? 'text-red-700' :
                                    item.type === 'warning' ? 'text-amber-700' : 'text-blue-700'
                                    }`}>{item.title}</h4>
                                <p className={`text-xs leading-relaxed ${item.type === 'critical' ? 'text-red-600' :
                                    item.type === 'warning' ? 'text-amber-600' : 'text-blue-600'
                                    }`}>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
                <Card className="border-0 shadow-sm bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg">Upload History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {uploadHistory.length > 0 ? (
                                uploadHistory.slice(0, 3).map((upload, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                                                <FileText size={20} />
                                            </div>
                                            <div>
                                                <div className="font-medium text-slate-900">{upload.name}</div>
                                                <div className="text-xs text-slate-500">{upload.date}</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className={`px-2 py-1 rounded text-xs font-bold ${upload.score >= 80 ? 'bg-green-100 text-green-700' :
                                                upload.score >= 60 ? 'bg-blue-100 text-blue-700' :
                                                    'bg-amber-100 text-amber-700'
                                                }`}>
                                                {upload.score}%
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-slate-400 hover:text-blue-600 transition-colors"
                                                onClick={() => handleDownload(upload.reportUrl || upload.fileUrl || "#", "ATS_Analysis_Report.txt")}
                                            >
                                                <Download size={16} />
                                            </Button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-slate-500 text-center py-4">No upload history found.</p>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-sm bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg">My Applications</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {appliedJobs.length > 0 ? (
                                appliedJobs.map((app, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                                        <div className="flex items-center gap-3">
                                            <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${app.logoColor}`}>
                                                <Building2 size={20} />
                                            </div>
                                            <div>
                                                <div className="font-medium text-slate-900">{app.title}</div>
                                                <div className="text-xs text-slate-500">{app.company} • Applied {app.appliedDate}</div>
                                            </div>
                                        </div>
                                        <div className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs font-bold">
                                            Applied
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-slate-500 text-center py-4">No applications sent yet.</p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <JobRecommendations onApply={handleJobApply} userSkills={userSkills} />
        </div>
    );
}
