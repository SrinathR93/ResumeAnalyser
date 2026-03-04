import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/landing/hero";
import { PortalSelection } from "@/components/landing/portal-selection";
import { ValueProps } from "@/components/landing/value-props";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />
      <Hero />
      <PortalSelection />
      <ValueProps />

      <footer className="py-8 border-t border-slate-100 dark:border-slate-800">
        <div className="container px-4 mx-auto flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
          <div className="flex items-center gap-2 mb-4 md:mb-0 font-semibold text-slate-700 dark:text-slate-300">
            Resume Analyser
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-600">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600">Terms of Service</a>
            <a href="#" className="hover:text-blue-600">Support</a>
          </div>
          <div className="mt-4 md:mt-0">
            © 2024 Resume Analyser. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
