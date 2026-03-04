"use client";

import { CheckCircle2, XCircle, Loader2 } from "lucide-react";

export interface FileItem {
    id: string;
    name: string;
    status: "processing" | "success" | "error";
    progress: number;
    score?: number;
    message?: string;
    skills?: string[];
}

interface ProcessingQueueProps {
    files: FileItem[];
}

export function ProcessingQueue({ files }: ProcessingQueueProps) {
    if (files.length === 0) return null;

    const activeFiles = files.filter(f => f.status === "processing").length;

    const sortedFiles = [...files].sort((a, b) => {
        if (a.status === "processing" && b.status !== "processing") return -1;
        if (b.status === "processing" && a.status !== "processing") return 1;

        // Sort remaining by score descending
        const scoreA = a.score || 0;
        const scoreB = b.score || 0;
        return scoreB - scoreA;
    });

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">Processing Queue</h3>
                {activeFiles > 0 && <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">{activeFiles} FILES ACTIVE</span>}
            </div>

            {sortedFiles.map((file) => (
                <div key={file.id} className="bg-white dark:bg-slate-900 border rounded-lg p-4 flex items-center justify-between shadow-sm relative overflow-hidden">
                    {file.status === "processing" && (
                        <div className="absolute bottom-0 left-0 h-1 bg-blue-600 transition-all duration-300" style={{ width: `${file.progress}%` }} />
                    )}

                    <div className="flex items-center gap-4 relative z-10 w-full">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${file.status === "success" ? "bg-green-100 text-green-600" :
                            file.status === "error" ? "bg-red-100 text-red-600" :
                                "bg-blue-100 text-blue-600"
                            }`}>
                            {file.status === "success" ? <CheckCircle2 size={18} /> :
                                file.status === "error" ? <XCircle size={18} /> :
                                    <Loader2 size={18} className="animate-spin" />}
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                                <p className="font-medium text-sm text-slate-900 dark:text-white truncate">{file.name}</p>
                                {file.status === "success" && (
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${(file.score || 0) >= 70 ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                                        }`}>
                                        {(file.score || 0) >= 70 ? "MATCHED" : "LOW SCORE"}
                                    </span>
                                )}
                                {file.status === "error" && (
                                    <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-bold">REJECTED</span>
                                )}
                            </div>

                            <div className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                                {file.status === "processing" ? "Analyzing core competencies..." :
                                    file.status === "success" ? (
                                        <>
                                            <span>Score: {file.score}% • Matched Skills:</span>
                                            <div className="flex gap-1 flex-wrap">
                                                {file.skills?.map(skill => (
                                                    <span key={skill} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded text-[10px] font-medium border border-slate-200 dark:border-slate-700">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </>
                                    ) : file.message || "Processing failed"
                                }
                            </div>
                        </div>

                        <div className={`text-xs font-bold whitespace-nowrap ml-4 ${file.status === "success" ? "text-green-600" :
                            file.status === "error" ? "text-red-600" : "text-blue-600"
                            }`}>
                            {file.status === "processing" ? `${file.progress}%` :
                                file.status === "success" ? "100% Complete" : "Failed"}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
