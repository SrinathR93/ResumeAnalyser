"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Briefcase, Bell, Lock, Loader2, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
    const [fullName, setFullName] = useState("Alex Johnson");
    const [emailAddress, setEmailAddress] = useState("alex.johnson@example.com");
    const [targetJobTitle, setTargetJobTitle] = useState("Software Engineer");
    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState("");

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
    const [passwordMessage, setPasswordMessage] = useState("");
    const [passwordMessageType, setPasswordMessageType] = useState<"success" | "error">("success");

    const handleUpdatePassword = () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            setPasswordMessageType("error");
            setPasswordMessage("All fields are required");
            return;
        }

        if (newPassword !== confirmPassword) {
            setPasswordMessageType("error");
            setPasswordMessage("Passwords do not match");
            return;
        }

        setIsUpdatingPassword(true);
        setPasswordMessage("");

        // Simulate API call
        setTimeout(() => {
            setIsUpdatingPassword(false);
            setPasswordMessageType("success");
            setPasswordMessage("Password updated successfully!");
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setTimeout(() => setPasswordMessage(""), 3000);
        }, 1000);
    };

    const handleSaveProfile = () => {
        setIsSaving(true);
        setSaveMessage("");

        // Simulate API call
        setTimeout(() => {
            setIsSaving(false);
            setSaveMessage("Profile information saved successfully!");
            setTimeout(() => setSaveMessage(""), 3000);
        }, 1000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>
                <p className="text-slate-500 mt-1">Manage your profile, preferences, and account security.</p>
            </div>

            <div className="grid gap-6">
                {/* Profile Settings */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User size={20} className="text-blue-600" />
                            Profile Information
                        </CardTitle>
                        <CardDescription>Update your personal details and target job roles.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                    <Input
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="pl-9"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                    <Input
                                        value={emailAddress}
                                        onChange={(e) => setEmailAddress(e.target.value)}
                                        className="pl-9"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Target Job Title</label>
                            <div className="relative">
                                <Briefcase className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                <Input
                                    value={targetJobTitle}
                                    onChange={(e) => setTargetJobTitle(e.target.value)}
                                    className="pl-9"
                                />
                            </div>
                        </div>
                        <div className="pt-2 flex items-center gap-4">
                            <Button onClick={handleSaveProfile} disabled={isSaving}>
                                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Changes
                            </Button>
                            {saveMessage && (
                                <p className="text-sm text-green-600 flex items-center gap-1">
                                    <CheckCircle2 size={16} />
                                    {saveMessage}
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Notifications */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Bell size={20} className="text-amber-600" />
                            Notifications
                        </CardTitle>
                        <CardDescription>Choose what you want to be notified about.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg bg-slate-50 dark:bg-slate-900/50">
                            <div>
                                <p className="font-medium text-sm">Analysis Complete</p>
                                <p className="text-xs text-slate-500">Get notified when your resume score is ready.</p>
                            </div>
                            <div className="h-6 w-11 bg-blue-600 rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg bg-slate-50 dark:bg-slate-900/50">
                            <div>
                                <p className="font-medium text-sm">Job Matches</p>
                                <p className="text-xs text-slate-500">Alerts when a job matches your profile  90%.</p>
                            </div>
                            <div className="h-6 w-11 bg-blue-600 rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Security */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Lock size={20} className="text-slate-600" />
                            Security
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 max-w-sm">
                        <div className="space-y-2">
                            <Label htmlFor="current">Current Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                <Input
                                    id="current"
                                    type="password"
                                    className="pl-9"
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="new">New Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                <Input
                                    id="new"
                                    type="password"
                                    className="pl-9"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="confirm">Confirm New Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                <Input
                                    id="confirm"
                                    type="password"
                                    className="pl-9"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="pt-2">
                            <Button
                                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700"
                                onClick={handleUpdatePassword}
                                disabled={isUpdatingPassword}
                            >
                                {isUpdatingPassword ? (
                                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Updating...</>
                                ) : "Update Password"}
                            </Button>
                            {passwordMessage && (
                                <p className={`text-sm mt-3 flex items-center gap-1 font-medium ${passwordMessageType === 'error' ? 'text-red-600' : 'text-green-600'}`}>
                                    <CheckCircle2 size={16} className={passwordMessageType === 'error' ? 'hidden' : ''} />
                                    {passwordMessage}
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
