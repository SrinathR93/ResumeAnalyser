"use client";

import { useState, useRef } from "react";
import { Upload, FileText, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface Improvement {
    title: string;
    description: string;
    type: "critical" | "warning" | "info";
}

interface ResumeUploadProps {
    onUploadComplete?: (score: number, improvements: Improvement[], fileName: string, fileUrl?: string, skills?: string[], reportUrl?: string) => void;
}

export function ResumeUpload({ onUploadComplete }: ResumeUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [isAnalyzed, setIsAnalyzed] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const possibleImprovements: Improvement[] = [
        { title: "Missing Section", description: "Certifications section was not found. Adding industry-relevant certs increases visibility.", type: "critical" },
        { title: "Contact Info", description: "Missing GitHub/Portfolio link. Recruiter feedback suggests adding a live work link.", type: "warning" },
        { title: "Formatting Tip", description: "Avoid using complex multi-column layouts; they can confuse older ATS parsers.", type: "info" },
        { title: "Action Verbs", description: "Use strong action verbs like 'Led', 'Developed', 'Optimized' to start bullet points.", type: "warning" },
        { title: "Quantifiable Results", description: "Add numbers to your achievements (e.g., 'Increased sales by 20%').", type: "critical" },
        { title: "File Format", description: "PDF is preferred, but ensure it is text-selectable for best parsing.", type: "info" },
    ];

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (selectedFile: File) => {
        setFile(selectedFile);
        analyzeResume(selectedFile);
    };

    const analyzeResume = async (uploadFile: File) => {
        setIsUploading(true);

        try {
            // Import dynamically to avoid SSR issues if any, but standard import is fine usually.
            const { uploadResumeMeta } = await import('@/lib/api');

            // Call the backend API with the actual file
            const result = await uploadResumeMeta(uploadFile);

            setIsUploading(false);
            setIsAnalyzed(true);

            // Use the score from the backend (real ATS analysis)
            const newScore = result.score;

            // Use improvements from backend analysis if available, otherwise fallback
            let selectedImprovements: Improvement[] = [];
            if (result.improvements && result.improvements.length > 0) {
                selectedImprovements = result.improvements.slice(0, 3).map((imp: any) => ({
                    title: imp.title,
                    description: imp.description,
                    type: imp.type || 'info',
                }));
            } else {
                const shuffled = [...possibleImprovements].sort(() => 0.5 - Math.random());
                selectedImprovements = shuffled.slice(0, 3);
            }

            if (onUploadComplete && uploadFile) {
                const skills = result.details?.technicalSkills || [];
                onUploadComplete(newScore, selectedImprovements, uploadFile.name, result.fileUrl, skills, result.reportUrl);
            }
        } catch (error: any) {
            console.error("Upload failed", error);
            setIsUploading(false);
            alert(`Upload Failed: ${error.message || "Unknown error"}. Check backend terminal/console for more details.`);
        }
    };

    const resetUpload = () => {
        setFile(null);
        setIsAnalyzed(false);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    if (isAnalyzed) {
        return (
            <div className="border-2 border-solid border-green-200 bg-green-50 rounded-xl p-8 text-center relative animate-in fade-in zoom-in duration-300">
                <button onClick={resetUpload} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                    <X size={20} />
                </button>
                <div className="mx-auto h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
                    <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Analysis Complete!</h3>
                <p className="text-slate-600 mb-6">
                    <span className="font-semibold">{file?.name}</span> has been processed successfully.
                </p>
                <p className="text-sm text-slate-500">
                    Review your updated ATS Score and Keyword analysis below.
                </p>
            </div>
        );
    }

    return (
        <div
            className={cn(
                "border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ease-in-out relative",
                isDragging
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-[1.02]"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/50"
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <input
                type="file"
                className="hidden"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept=".pdf,.docx,.doc"
            />

            {isUploading ? (
                <div className="py-8">
                    <div className="mx-auto h-12 w-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4" />
                    <p className="font-medium text-slate-900 dark:text-white">Analyzing Resume...</p>
                    <p className="text-sm text-slate-500">Extracting keywords and calculating ATS score</p>
                </div>
            ) : (
                <>
                    <div className="mx-auto h-12 w-12 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-blue-600 mb-4 transition-transform group-hover:scale-110">
                        <Upload className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Upload Resume</h3>
                    <p className="text-sm text-slate-500 mb-6">Drag and drop your PDF or Docx here, or click to browse files</p>
                    <Button
                        variant="outline"
                        className="bg-white hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        Browse Files
                    </Button>
                </>
            )}
        </div>
    );
}
