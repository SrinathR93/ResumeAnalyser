"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface LoginFormProps {
    role: "student" | "hr";
    title: string;
    description: string;
}

export function LoginForm({ role, title, description }: LoginFormProps) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);
        setError("");

        const formData = new FormData(event.currentTarget);
        const username = formData.get("username") as string;
        const password = formData.get("password") as string;

        try {
            const result = await signIn("credentials", {
                username,
                password,
                role,
                redirect: false,
            });

            if (result?.error) {
                setError("Invalid credentials. For demo use: student/password or hr/password");
                setIsLoading(false);
            } else {
                router.push(role === "student" ? "/student/dashboard" : "/hr/dashboard");
            }
        } catch (error) {
            setError("An error occurred. Please try again.");
            setIsLoading(false);
        }
    }

    return (
        <Card className="w-full max-w-md mx-auto shadow-lg border-0 bg-white/90 backdrop-blur">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center">{title}</CardTitle>
                <CardDescription className="text-center">
                    {description}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Input
                            id="username"
                            name="username"
                            placeholder="Username"
                            required
                            disabled={isLoading}
                            defaultValue={role}
                        />
                    </div>
                    <div className="space-y-2">
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Password"
                            required
                            disabled={isLoading}
                            defaultValue="password"
                        />
                    </div>
                    {error && <p className="text-sm text-red-500 text-center">{error}</p>}
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 mt-2" type="submit" disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Sign In
                    </Button>
                </form>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4 text-center text-sm text-muted-foreground">
                <div className="text-xs">
                    Demo Credentials: <span className="font-mono text-slate-700">{role}</span> / <span className="font-mono text-slate-700">password</span>
                </div>
            </CardFooter>
        </Card>
    );
}
