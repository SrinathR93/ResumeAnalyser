"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Calendar, Filter, Activity, Loader2, Check } from "lucide-react";
import { HRStats } from "@/components/hr/stats-cards";

export default function HRReportsPage() {
    // Real-time states
    const [pipelineData, setPipelineData] = useState([
        { id: '1', label: "Applied", count: 1240, color: "bg-blue-500", width: 100 },
        { id: '2', label: "Screening", count: 850, color: "bg-blue-400", width: 68 },
        { id: '3', label: "Interview", count: 320, color: "bg-indigo-500", width: 25 },
        { id: '4', label: "Offer Sent", count: 45, color: "bg-purple-500", width: 3.6 },
        { id: '5', label: "Hired", count: 28, color: "bg-green-500", width: 2.2 },
    ]);

    const [sourceData, setSourceData] = useState([
        { id: '1', label: "LinkedIn", value: 45, color: "bg-blue-600" },
        { id: '2', label: "Employee Referral", value: 30, color: "bg-green-500" },
        { id: '3', label: "Company Website", value: 15, color: "bg-slate-500" },
        { id: '4', label: "Job Boards", value: 10, color: "bg-orange-500" },
    ]);

    const [diversityData, setDiversityData] = useState({ female: 42, male: 58 });
    const [isExporting, setIsExporting] = useState(false);
    const [exportSuccess, setExportSuccess] = useState(false);
    const [isFiltering, setIsFiltering] = useState(false);

    const handleFilter = () => {
        setIsFiltering(true);
        // Simulate applying a deep filter that shuffles the data
        setTimeout(() => {
            setPipelineData(prev => prev.map(stage => ({
                ...stage,
                count: Math.max(10, Math.floor(stage.count * (Math.random() * 0.6 + 0.4))) // Reduce counts by 40-60% to simulate narrowing down
            })));
            setIsFiltering(false);
        }, 600);
    };

    const handleExport = () => {
        setIsExporting(true);

        // Simulate generation time
        setTimeout(() => {
            // Build CSV Content based on current dynamic state
            const csvRows = [
                ["Hiring Analytics Report", new Date().toLocaleString()],
                [],
                ["Pipeline Stage", "Candidate Count"],
                ...pipelineData.map(item => [item.label, item.count.toString()]),
                [],
                ["Source Effectiveness", "Percentage"],
                ...sourceData.map(item => [item.label, `${item.value}%`]),
                [],
                ["Diversity Metrics", "Percentage"],
                ["Female", `${diversityData.female}%`],
                ["Male", `${diversityData.male}%`]
            ];

            const csvContent = csvRows.map(e => e.join(",")).join("\n");

            // Create a blob and trigger browser download
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);

            link.setAttribute('href', url);
            link.setAttribute('download', `hr_analytics_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setIsExporting(false);
            setExportSuccess(true);
            setTimeout(() => setExportSuccess(false), 2000); // Clear checkmark after 2s
        }, 1000);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            // Randomly update pipeline (1 in 3 chance)
            if (Math.random() > 0.6) {
                setPipelineData(prev => {
                    const newData = [...prev];
                    const stageToUpdate = Math.floor(Math.random() * 3); // Update top 3 stages more often
                    newData[stageToUpdate].count += Math.floor(Math.random() * 3) + 1;

                    const maxCount = newData[0].count;
                    return newData.map(stage => ({
                        ...stage,
                        width: Math.max(2, (stage.count / maxCount) * 100)
                    }));
                });
            }

            // Randomly tweak source values to jitter slightly
            if (Math.random() > 0.7) {
                setSourceData(prev => {
                    const newData = [...prev];
                    const idx1 = Math.floor(Math.random() * newData.length);
                    const idx2 = (idx1 + 1) % newData.length;

                    if (newData[idx1].value > 5) {
                        newData[idx1].value -= 1;
                        newData[idx2].value += 1;
                    }
                    return newData;
                });
            }

            // Rarely adjust diversity metrics slightly
            if (Math.random() > 0.9) {
                setDiversityData(prev => {
                    const diff = Math.random() > 0.5 ? 1 : -1;
                    if (prev.female + diff > 30 && prev.female + diff < 70) {
                        return { female: prev.female + diff, male: prev.male - diff };
                    }
                    return prev;
                });
            }

        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-3">
                        Hiring Analytics
                        <span className="flex items-center gap-1 text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                            <Activity size={12} className="animate-pulse" /> Live Now
                        </span>
                    </h1>
                    <p className="text-slate-500">Insights into your recruitment pipeline and candidate performance.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <Calendar size={16} /> Last 30 Days
                    </Button>
                    <Button variant="outline" className="gap-2" onClick={handleFilter} disabled={isFiltering}>
                        {isFiltering ? <Loader2 size={16} className="animate-spin" /> : <Filter size={16} />}
                        {isFiltering ? "Filtering..." : "Filter"}
                    </Button>
                    <Button
                        onClick={handleExport}
                        disabled={isExporting || exportSuccess}
                        className={`gap-2 text-white shadow-lg transition-colors ${exportSuccess ? "bg-green-600 hover:bg-green-700 shadow-green-600/20" : "bg-blue-600 hover:bg-blue-700 shadow-blue-600/20"
                            }`}
                    >
                        {isExporting ? <Loader2 size={16} className="animate-spin" /> :
                            exportSuccess ? <Check size={16} /> :
                                <Download size={16} />}
                        {isExporting ? "Exporting..." :
                            exportSuccess ? "Exported!" :
                                "Export Report"}
                    </Button>
                </div>
            </div>

            {/* Key Metrics */}
            <HRStats />

            <div className="grid md:grid-cols-2 gap-6">
                {/* Hiring Pipeline Chart Placeholder */}
                <Card>
                    <CardHeader>
                        <CardTitle>Hiring Pipeline</CardTitle>
                        <CardDescription>Candidates by stage in the recruitment process</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {pipelineData.map((stage) => (
                                <PipelineStage
                                    key={stage.id}
                                    label={stage.label}
                                    count={stage.count}
                                    color={stage.color}
                                    width={`${stage.width}%`}
                                />
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Source Effectiveness Placeholder */}
                <Card>
                    <CardHeader>
                        <CardTitle>Source Effectiveness</CardTitle>
                        <CardDescription>Where your best candidates are coming from</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center min-h-[250px]">
                        <div className="space-y-6 w-full">
                            {sourceData.map((source) => (
                                <SourceBar key={source.id} label={source.label} value={source.value} color={source.color} />
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Time to Hire</CardTitle>
                        <CardDescription>Average days to hire by department</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-64 flex items-end justify-between px-4 gap-4">
                            <Bar label="Engineering" height="h-48" value="45 days" />
                            <Bar label="Product" height="h-32" value="32 days" />
                            <Bar label="Design" height="h-24" value="28 days" />
                            <Bar label="Marketing" height="h-20" value="21 days" />
                            <Bar label="Sales" height="h-16" value="18 days" />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Diversity Metrics</CardTitle>
                        <CardDescription>Demographic breakdown</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center gap-6">
                        <div className="relative h-40 w-40 rounded-full border-8 border-slate-100 flex items-center justify-center transition-all duration-500">
                            <div className="text-center">
                                <div className="text-2xl font-bold">{diversityData.female}%</div>
                                <div className="text-xs text-slate-500">Female</div>
                            </div>
                            <svg className="absolute inset-0 h-full w-full -rotate-90 text-pink-500 transition-all duration-1000" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="46" fill="transparent" stroke="currentColor" strokeWidth="8" strokeDasharray="-289" strokeDashoffset={-289 * (diversityData.female / 100)} />
                            </svg>
                        </div>
                        <div className="grid grid-cols-2 w-full gap-4 text-center">
                            <div className="p-3 bg-slate-50 rounded-lg transition-colors">
                                <div className="font-bold text-slate-900">{diversityData.male}%</div>
                                <div className="text-xs text-slate-500">Male</div>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-lg transition-colors">
                                <div className="font-bold text-slate-900">{diversityData.female}%</div>
                                <div className="text-xs text-slate-500">Female</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function PipelineStage({ label, count, color, width }: { label: string, count: number, color: string, width: string }) {
    return (
        <div>
            <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-slate-700">{label}</span>
                <span className="text-slate-500 transition-all duration-500">{count.toLocaleString()}</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${color} rounded-full transition-all duration-1000 ease-in-out`} style={{ width }} />
            </div>
        </div>
    );
}

function SourceBar({ label, value, color }: { label: string, value: number, color: string }) {
    return (
        <div className="flex items-center gap-4">
            <span className="w-32 text-sm text-slate-600 font-medium">{label}</span>
            <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${color} rounded-full transition-all duration-1000`} style={{ width: `${value}%` }} />
            </div>
            <span className="w-12 text-sm text-slate-500 text-right transition-all">{value}%</span>
        </div>
    )
}

function Bar({ label, height, value }: { label: string, height: string, value: string }) {
    return (
        <div className="flex flex-col items-center gap-2 group cursor-pointer flex-1">
            <div className="text-xs font-bold text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity mb-1">{value}</div>
            <div className={`w-full ${height} bg-blue-100 group-hover:bg-blue-500 rounded-t-lg transition-colors relative`}></div>
            <span className="text-xs font-medium text-slate-500 truncate w-full text-center">{label}</span>
        </div>
    )
}
