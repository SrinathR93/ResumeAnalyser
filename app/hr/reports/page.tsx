"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Calendar, Filter } from "lucide-react";
import { HRStats } from "@/components/hr/stats-cards";

export default function HRReportsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Hiring Analytics</h1>
                    <p className="text-slate-500">Insights into your recruitment pipeline and candidate performance.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <Calendar size={16} /> Last 30 Days
                    </Button>
                    <Button variant="outline" className="gap-2">
                        <Filter size={16} /> Filter
                    </Button>
                    <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20">
                        <Download size={16} /> Export Report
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
                            <PipelineStage label="Applied" count={1240} color="bg-blue-500" width="100%" />
                            <PipelineStage label="Screening" count={850} color="bg-blue-400" width="68%" />
                            <PipelineStage label="Interview" count={320} color="bg-indigo-500" width="25%" />
                            <PipelineStage label="Offer Sent" count={45} color="bg-purple-500" width="3.6%" />
                            <PipelineStage label="Hired" count={28} color="bg-green-500" width="2.2%" />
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
                            <SourceBar label="LinkedIn" value={45} color="bg-blue-600" />
                            <SourceBar label="Employee Referral" value={30} color="bg-green-500" />
                            <SourceBar label="Company Website" value={15} color="bg-slate-500" />
                            <SourceBar label="Job Boards" value={10} color="bg-orange-500" />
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
                        <div className="relative h-40 w-40 rounded-full border-8 border-slate-100 flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-2xl font-bold">42%</div>
                                <div className="text-xs text-slate-500">Female</div>
                            </div>
                            <svg className="absolute inset-0 h-full w-full -rotate-90 text-pink-500" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="46" fill="transparent" stroke="currentColor" strokeWidth="8" strokeDasharray="289" strokeDashoffset="167" />
                            </svg>
                        </div>
                        <div className="grid grid-cols-2 w-full gap-4 text-center">
                            <div className="p-3 bg-slate-50 rounded-lg">
                                <div className="font-bold text-slate-900">58%</div>
                                <div className="text-xs text-slate-500">Male</div>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-lg">
                                <div className="font-bold text-slate-900">42%</div>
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
                <span className="text-slate-500">{count}</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${color} rounded-full`} style={{ width }} />
            </div>
        </div>
    );
}

function SourceBar({ label, value, color }: { label: string, value: number, color: string }) {
    return (
        <div className="flex items-center gap-4">
            <span className="w-32 text-sm text-slate-600 font-medium">{label}</span>
            <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${color} rounded-full`} style={{ width: `${value}%` }} />
            </div>
            <span className="w-12 text-sm text-slate-500 text-right">{value}%</span>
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
