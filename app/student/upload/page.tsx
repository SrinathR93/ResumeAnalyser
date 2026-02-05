"use client";

import { ResumeUpload } from "@/components/student/resume-upload";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Clock } from "lucide-react";

export default function UploadPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Upload Resume</h1>
                <p className="text-slate-500 mt-1">Upload a new version of your resume for a fresh analysis.</p>
            </div>

            <ResumeUpload />

            <div className="mt-12">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Upload History</h3>
                <div className="space-y-4">
                    {/* History Item 1 */}
                    <Card className="border shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-900 dark:text-white">Senior_Dev_Resume_V2.pdf</p>
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <Clock size={12} />
                                        <span>Uploaded 2 hours ago</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded">Score: 88</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* History Item 2 */}
                    <Card className="border shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 bg-slate-50 text-slate-500 rounded-lg flex items-center justify-center">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-900 dark:text-white">Senior_Dev_Resume_V1.pdf</p>
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <Clock size={12} />
                                        <span>Uploaded 2 days ago</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="inline-block px-2 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded">Score: 72</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
