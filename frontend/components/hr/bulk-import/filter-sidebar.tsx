"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";

export function FilterSidebar() {
    const [skills, setSkills] = useState(["React", "TypeScript", "Node.js"]);
    const [newSkill, setNewSkill] = useState("");

    const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && newSkill.trim() && !skills.includes(newSkill.trim())) {
            setSkills([...skills, newSkill.trim()]);
            setNewSkill("");
        }
    };

    const handleRemoveSkill = (skillToRemove: string) => {
        setSkills(skills.filter(s => s !== skillToRemove));
    };

    return (
        <div className="w-full lg:w-80 bg-white dark:bg-slate-900 rounded-xl border p-6 h-fit space-y-8 shadow-sm">

            <div>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <span className="text-blue-600">≡</span> Set Selection Criteria
                </h3>

                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-medium mb-2 block">Required Skills</label>
                        <div className="flex flex-wrap gap-2 mb-2">
                            {skills.map((skill) => (
                                <span key={skill} className="bg-blue-600 text-white text-xs px-2 py-1 rounded-md flex items-center gap-1">
                                    {skill} <X size={12} className="cursor-pointer" onClick={() => handleRemoveSkill(skill)} />
                                </span>
                            ))}
                        </div>
                        <Input
                            placeholder="Add skill (press Enter)..."
                            className="text-sm h-8"
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            onKeyDown={handleAddSkill}
                        />
                    </div>

                    <div>
                        <div className="flex justify-between text-sm font-medium mb-3">
                            <span>Minimum ATS Score</span>
                            <span className="text-blue-600 font-bold">70%</span>
                        </div>
                        {/* Slider placeholder since shadcn slider isn't installed, mimicking with div */}
                        <div className="relative h-2 bg-slate-100 rounded-full">
                            <div className="absolute left-0 top-0 h-full bg-blue-600 rounded-full w-[70%]" />
                            <div className="absolute left-[70%] top-1/2 -translate-y-1/2 h-4 w-4 bg-blue-600 rounded-full border-2 border-white shadow shadow-blue-600/50 cursor-pointer" />
                        </div>
                        <p className="text-xs text-slate-400 mt-2">Resumes scoring below this will be automatically rejected.</p>
                    </div>
                </div>
            </div>

            <Button
                variant="outline"
                className="w-full bg-slate-50 border-slate-200 hover:bg-slate-100"
                onClick={() => {
                    setSkills([]);
                    setNewSkill("");
                }}
            >
                Reset Filters
            </Button>
        </div>
    );
}
