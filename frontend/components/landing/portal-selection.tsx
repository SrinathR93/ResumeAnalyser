import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Building2, ArrowRight } from "lucide-react";
import Image from "next/image";

export function PortalSelection() {
    return (
        <section className="py-20 bg-white dark:bg-slate-950">
            <div className="container px-4 mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Choose Your Portal</h2>
                    <p className="text-slate-600 dark:text-slate-400">Select the interface designed specifically for your professional needs.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Student Portal Card */}
                    <Card className="hover:shadow-lg transition-shadow border-slate-200 dark:border-slate-800 overflow-hidden">
                        <div className="h-48 bg-slate-100 relative">
                            {/* Ideally use Next.js Image here with a real src, implementing placeholder for now */}
                            <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                                [Student Image Placeholder]
                            </div>
                        </div>
                        <CardContent className="p-8">
                            <div className="flex items-center gap-3 mb-4">
                                <GraduationCap className="h-6 w-6 text-blue-600" />
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Student Portal</h3>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                                Optimize your resume for the modern job market. Get instant feedback on your ATS score, identify missing keywords, and improve your visibility to top-tier recruiters.
                            </p>
                            <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                                <Link href="/login/student">
                                    Login as Student <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>

                    {/* HR Portal Card */}
                    <Card className="hover:shadow-lg transition-shadow border-slate-200 dark:border-slate-800 overflow-hidden">
                        <div className="h-48 bg-slate-100 relative">
                            <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                                [HR Image Placeholder]
                            </div>
                        </div>
                        <CardContent className="p-8">
                            <div className="flex items-center gap-3 mb-4">
                                <Building2 className="h-6 w-6 text-blue-600" />
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">HR Recruiter Portal</h3>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                                Streamline your entire hiring pipeline. Screen thousands of resumes in seconds using AI and identify the highest-quality talent with objective ATS metrics.
                            </p>
                            <Button asChild variant="outline" className="w-full border-blue-200 text-blue-700 hover:bg-blue-50">
                                <Link href="/login/hr">
                                    Login as HR <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
