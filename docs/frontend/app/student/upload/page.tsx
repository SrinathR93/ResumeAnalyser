"use client";

import { useState } from "react";
import { ResumeUpload, Improvement } from "@/components/student/resume-upload";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Clock } from "lucide-react";
import { cn } from "@/lib/utils";


interface HistoryItem {
    id: string;
    fileName: string;
    date: string;
    score: number;
}

const initialHistory: HistoryItem[] = [
    {
        id: "1",
        fileName: "Senior_Dev_Resume_V2.pdf",
        date: "2 hours ago",
        score: 88,
    },
    {
        id: "2",
        fileName: "Senior_Dev_Resume_V1.pdf",
        date: "2 days ago",
        score: 72,
    }
];

export default function UploadPage() {
    const [history, setHistory] = useState<HistoryItem[]>(initialHistory);


    const handleUploadComplete = (score: number, improvements: Improvement[], fileName: string) => {
        const newItem: HistoryItem = {
            id: Date.now().toString(),
            fileName: fileName,
            date: "Just now",
            score: score
        };
        setHistory(prev => [newItem, ...prev]);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Upload Resume</h1>
                <p className="text-slate-500 mt-1">Upload a new version of your resume for a fresh analysis.</p>
            </div>

            <ResumeUpload onUploadComplete={handleUploadComplete} />

            <div className="mt-12">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Upload History</h3>
                {history.length === 0 ? (
                    <p className="text-slate-500">No upload history yet.</p>
                ) : (
                    <div className="space-y-4">
                        {history.map((item) => (
                            <Card key={item.id} className="border shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                            <FileText size={20} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900 dark:text-white">{item.fileName}</p>
                                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                                <Clock size={12} />
                                                <span>Uploaded {item.date}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className={cn(
                                            "inline-block px-2 py-1 text-xs font-bold rounded",
                                            item.score >= 80 ? "bg-green-100 text-green-700" :
                                                item.score >= 60 ? "bg-amber-100 text-amber-700" :
                                                    "bg-red-100 text-red-700"
                                        )}>
                                            Score: {item.score}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}


