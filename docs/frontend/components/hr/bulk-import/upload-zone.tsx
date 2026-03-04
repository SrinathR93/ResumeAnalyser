"use client";

import { Button } from "@/components/ui/button";
import { UploadCloud } from "lucide-react";
import { useRef, ChangeEvent } from "react";

interface UploadZoneProps {
    onFilesSelected: (files: File[]) => void;
}

export function UploadZone({ onFilesSelected }: UploadZoneProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onFilesSelected(Array.from(e.target.files));
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    return (
        <div
            className="border-2 border-dashed border-blue-200 dark:border-blue-900/30 rounded-xl p-12 bg-blue-50/50 dark:bg-slate-900/50 text-center mb-8 relative hover:bg-blue-50 transition-colors cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
        >
            <input
                type="file"
                multiple
                className="hidden"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.docx,.doc,.rtf"
            />
            <div className="flex flex-col items-center justify-center">
                <div className="h-14 w-14 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 mb-4 shadow-sm">
                    <UploadCloud size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Drag and drop resumes here</h3>
                <p className="text-slate-500 mb-6 text-sm">Supports PDF, DOCX, and RTF formats. Max 100 files.</p>
                <Button className="bg-blue-600 hover:bg-blue-700 w-40" onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                }}>Browse Files</Button>
            </div>
        </div>
    );
}
