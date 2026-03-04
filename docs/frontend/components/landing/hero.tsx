import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="relative py-20 lg:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-slate-950 -z-10" />

            <div className="container px-4 mx-auto text-center max-w-4xl">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
                    Master Your Career Path <br className="hidden md:block" />
                    with <span className="text-blue-600">AI-Driven Resume Analysis</span>
                </h1>

                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Whether you're a student aiming for your dream job or an HR professional seeking the perfect candidate, our platform bridges the gap with precision ATS scoring.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button asChild size="lg" className="h-12 px-8 text-base bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
                        <Link href="/login/student">
                            Start Free Analysis <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base w-full sm:w-auto bg-white/50 backdrop-blur-sm">
                        <Link href="#demo">View Demo</Link>
                    </Button>
                </div>
            </div>

            {/* Decorative background blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-200/20 rounded-full blur-3xl -z-20 pointer-events-none" />
        </section>
    );
}
