import { LoginForm } from "@/components/auth/login-form";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function HRLoginPage() {
    return (
        <div className="w-full max-w-md space-y-4">
            <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4 transition-colors">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
            </Link>
            <LoginForm
                role="hr"
                title="HR Recruiter Portal"
                description="Secure login for HR professionals and administrators"
            />
        </div>
    );
}
