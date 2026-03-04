import { CheckCircle2, XCircle } from "lucide-react";

interface KeywordGroup {
    name: string;
    found: boolean;
}

export function KeywordAnalysis() {
    const keywords: KeywordGroup[] = [
        { name: "Python", found: true },
        { name: "Data Analysis", found: true },
        { name: "Machine Learning", found: true },
        { name: "SQL Databases", found: false },
        { name: "Cloud Computing", found: false },
        { name: "Agile Methodology", found: false },
    ];

    const found = keywords.filter(k => k.found);
    const missing = keywords.filter(k => !k.found);

    return (
        <div className="grid grid-cols-2 gap-8">
            <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase mb-4 tracking-wider">Found</h4>
                <div className="space-y-3">
                    {found.map((k) => (
                        <div key={k.name} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                            <span className="text-slate-700 dark:text-slate-300">{k.name}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase mb-4 tracking-wider">Missing</h4>
                <div className="space-y-3">
                    {missing.map((k) => (
                        <div key={k.name} className="flex items-center gap-2 text-sm">
                            <XCircle className="h-4 w-4 text-red-500" />
                            <span className="text-slate-700 dark:text-slate-300">{k.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
