import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Building2 } from "lucide-react";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950">
            <div className="w-full max-w-4xl">
                <div className="mb-8">
                    <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Welcome Back</h1>
                        <p className="text-slate-500">Choose your portal to sign in</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <Link href="/login/student" className="group">
                        <Card className="h-full hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer">
                            <CardContent className="p-8 flex flex-col items-center text-center">
                                <div className="h-20 w-20 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <GraduationCap size={40} />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Student Portal</h2>
                                <p className="text-slate-500 mb-6">Access your resume analysis, view reports, and manage your job applications.</p>
                                <Button className="w-full bg-slate-100 text-slate-900 hover:bg-blue-600 hover:text-white group-hover:bg-blue-600 group-hover:text-white">Sign In as Student</Button>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/login/hr" className="group">
                        <Card className="h-full hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer">
                            <CardContent className="p-8 flex flex-col items-center text-center">
                                <div className="h-20 w-20 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <Building2 size={40} />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">HR Recruiter Portal</h2>
                                <p className="text-slate-500 mb-6">Manage candidate screenings, view talent pools, and access bulk import tools.</p>
                                <Button className="w-full bg-slate-100 text-slate-900 hover:bg-blue-600 hover:text-white group-hover:bg-blue-600 group-hover:text-white">Sign In as HR</Button>
                            </CardContent>
                        </Card>
                    </Link>
                </div>
            </div>
        </div>
    );
}
