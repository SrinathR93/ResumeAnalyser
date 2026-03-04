"use client";

import { FilterSidebar } from "@/components/hr/bulk-import/filter-sidebar";
import { UploadZone } from "@/components/hr/bulk-import/upload-zone";
import { ProcessingQueue, FileItem } from "@/components/hr/bulk-import/processing-queue";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { useState } from "react";

export default function BulkImportPage() {
    const [queue, setQueue] = useState<FileItem[]>([]);

    const handleFilesSelected = (files: File[]) => {
        const newQueueItems: FileItem[] = files.map(file => ({
            id: Math.random().toString(36).substr(2, 9),
            name: file.name,
            status: "processing",
            progress: 0
        }));

        setQueue(prev => [...newQueueItems, ...prev]);

        // Simulate processing for each file
        newQueueItems.forEach(item => {
            simulateProcessing(item.id);
        });
    };

    const simulateProcessing = (id: string) => {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.floor(Math.random() * 10) + 5;

            if (progress >= 100) {
                clearInterval(interval);
                const score = Math.floor(Math.random() * (98 - 40 + 1)) + 40;
                const status = score > 60 ? "success" : "error";
                const skills = ["React", "TypeScript", "Node.js", "Python"].sort(() => 0.5 - Math.random()).slice(0, 3);

                setQueue(prev => prev.map(item =>
                    item.id === id
                        ? {
                            ...item,
                            progress: 100,
                            status,
                            score,
                            skills,
                            message: status === "error" ? "Below threshold" : undefined
                        }
                        : item
                ));
            } else {
                setQueue(prev => prev.map(item =>
                    item.id === id ? { ...item, progress } : item
                ));
            }
        }, 300);
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">HR Import and Selection Criteria</h1>
                    <p className="text-slate-500">Set your screening parameters and bulk upload resumes for instantly automated evaluation.</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20">
                    <CheckCircle className="mr-2 h-4 w-4" /> Review Matches
                </Button>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                <FilterSidebar />

                <div className="flex-1">
                    <UploadZone onFilesSelected={handleFilesSelected} />
                    <ProcessingQueue files={queue} />

                    {queue.length === 0 && (
                        <div className="mt-12 text-center text-slate-400 p-8 border-2 border-dashed rounded-lg">
                            <p>No files uploaded yet.</p>
                        </div>
                    )}

                    {/* Recent Imports Table Placeholder - Simplified */}
                    <div className="mt-12 opacity-50 pointer-events-none grayscale">
                        <h3 className="font-bold text-lg mb-4">Recent Imports (History)</h3>
                        <div className="bg-white dark:bg-slate-900 rounded-lg border overflow-hidden">
                            <div className="p-4 border-b bg-slate-50 text-xs font-medium text-slate-500 flex justify-between uppercase">
                                <span>Batch ID / Date</span>
                                <span>Candidate Count</span>
                                <span>Avg. Match Score</span>
                                <span>Selection Status</span>
                            </div>
                            <div className="p-4 flex justify-between items-center text-sm border-b hover:bg-slate-50/50">
                                <div>
                                    <div className="font-bold">Batch #8421</div>
                                    <div className="text-xs text-slate-500">Oct 24, 2023 • 2:30 PM</div>
                                </div>
                                <div>45 Candidates</div>
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-blue-600">82%</span>
                                    <div className="w-16 h-1.5 bg-slate-100 rounded-full"><div className="w-[82%] h-full bg-blue-600 rounded-full" /></div>
                                </div>
                                <div className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">12 Matched / 33 Rejected</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
