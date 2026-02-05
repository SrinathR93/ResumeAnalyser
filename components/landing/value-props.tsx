import { BarChart3, Search, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function ValueProps() {
    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
            <div className="container px-4 mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Our Value Proposition</h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Unlock the power of AI to transform the recruitment process for both candidates and employers.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <Card className="border-none shadow-sm h-full">
                        <CardContent className="p-8 flex flex-col h-full">
                            <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-6 text-blue-600">
                                <BarChart3 className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">ATS Score Optimization</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                Get detailed reports on how well your resume performs against industry-standard ATS algorithms used by Fortune 500 companies.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm h-full">
                        <CardContent className="p-8 flex flex-col h-full">
                            <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-6 text-blue-600">
                                <Search className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Keyword Analysis</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                Identify missing skills and semantic keywords required for your specific target job descriptions to ensure your profile stands out.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm h-full">
                        <CardContent className="p-8 flex flex-col h-full">
                            <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-6 text-blue-600">
                                <Zap className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Automated Screening</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                Save hours of manual labor by automatically shortlisting the best candidates for your roles based on skill relevance and score.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
