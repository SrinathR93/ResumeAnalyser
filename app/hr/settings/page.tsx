"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Bell, Shield, Plug, Mail, Building, Globe, Lock } from "lucide-react";
import { useState } from "react";

export default function HRSettingsPage() {
    const [activeTab, setActiveTab] = useState("general");

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Settings</h1>
                <p className="text-slate-500">Manage your company profile, team access, and integrations.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Navigation */}
                <div className="w-full md:w-64 space-y-2">
                    <SettingsTab
                        active={activeTab === "general"}
                        onClick={() => setActiveTab("general")}
                        icon={Building}
                        label="Company Profile"
                    />
                    <SettingsTab
                        active={activeTab === "notifications"}
                        onClick={() => setActiveTab("notifications")}
                        icon={Bell}
                        label="Notifications"
                    />
                    <SettingsTab
                        active={activeTab === "team"}
                        onClick={() => setActiveTab("team")}
                        icon={User}
                        label="Team Management"
                    />
                    <SettingsTab
                        active={activeTab === "integrations"}
                        onClick={() => setActiveTab("integrations")}
                        icon={Plug}
                        label="Integrations"
                    />
                    <SettingsTab
                        active={activeTab === "security"}
                        onClick={() => setActiveTab("security")}
                        icon={Shield}
                        label="Security"
                    />
                </div>

                {/* Content Area */}
                <div className="flex-1 bg-white dark:bg-slate-900 rounded-lg border p-6 shadow-sm">
                    {activeTab === "general" && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">Company Information</h3>
                                <p className="text-sm text-slate-500">Update your company details visible to candidates.</p>
                            </div>
                            <div className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="companyName">Company Name</Label>
                                    <Input id="companyName" defaultValue="TechFlow Inc." />
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="industry">Industry</Label>
                                        <Input id="industry" defaultValue="Technology" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="size">Company Size</Label>
                                        <Input id="size" defaultValue="100-500 Employees" />
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="website">Website</Label>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                        <Input id="website" className="pl-9" defaultValue="https://techflow.io" />
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="description">About Company</Label>
                                    <textarea
                                        className="flex min-h-[120px] w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                        id="description"
                                        defaultValue="We are a leading technology company focused on building the future of software."
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 pt-4 border-t">
                                <Button variant="outline">Cancel</Button>
                                <Button className="bg-blue-600 hover:bg-blue-700">Save Changes</Button>
                            </div>
                        </div>
                    )}

                    {activeTab === "notifications" && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">Notification Preferences</h3>
                                <p className="text-sm text-slate-500">Choose what you want to be notified about.</p>
                            </div>
                            <div className="space-y-4">
                                <ToggleItem title="New Applications" description="Receive an email when a candidate applies." defaultChecked />
                                <ToggleItem title="Interview Reminders" description="Get notified 1 hour before scheduled interviews." defaultChecked />
                                <ToggleItem title="Candidate Messages" description="Receive email notifications for new candidate messages." defaultChecked />
                                <ToggleItem title="Weekly Reports" description="Receive a weekly summary of hiring activities." />
                            </div>
                            <div className="flex justify-end pt-4 border-t">
                                <Button className="bg-blue-600 hover:bg-blue-700">Save Preferences</Button>
                            </div>
                        </div>
                    )}

                    {activeTab === "team" && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">Team Members</h3>
                                    <p className="text-sm text-slate-500">Manage access to your hiring dashboard.</p>
                                </div>
                                <Button className="gap-2" variant="outline" size="sm">
                                    <Mail size={14} /> Invite Member
                                </Button>
                            </div>

                            <div className="space-y-4">
                                <TeamMember name="Sarah Connor" email="sarah@techflow.io" role="Admin" />
                                <TeamMember name="John Smith" email="john@techflow.io" role="Recruiter" />
                                <TeamMember name="Emily Chen" email="emily@techflow.io" role="Interviewer" />
                            </div>
                        </div>
                    )}

                    {activeTab === "integrations" && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">Connected Apps</h3>
                                <p className="text-sm text-slate-500">Integrate with your favorite tools.</p>
                            </div>
                            <div className="space-y-4">
                                <IntegrationItem
                                    name="Slack"
                                    description="Get hiring updates directly in your Slack channels."
                                    icon="https://cdn.brandfetch.io/slack.com/w/100/h/100/fallback/lettermark/icon"
                                    connected
                                />
                                <IntegrationItem
                                    name="Zoom"
                                    description="Automatically generate Zoom links for interviews."
                                    icon="https://cdn.brandfetch.io/zoom.us/w/100/h/100/fallback/lettermark/icon"
                                />
                                <IntegrationItem
                                    name="Google Calendar"
                                    description="Sync interviews with your calendar."
                                    icon="https://cdn.brandfetch.io/google.com/w/100/h/100/fallback/lettermark/icon"
                                    connected
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === "security" && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">Security Settings</h3>
                                <p className="text-sm text-slate-500">Manage your password and security preferences.</p>
                            </div>
                            <div className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="current">Current Password</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                        <Input id="current" type="password" className="pl-9" />
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="new">New Password</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                        <Input id="new" type="password" className="pl-9" />
                                    </div>
                                </div>
                                <Button className="w-fit bg-blue-600 hover:bg-blue-700">Update Password</Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function SettingsTab({ active, onClick, icon: Icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
    return (
        <button
            onClick={onClick}
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center gap-3 ${active ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
        >
            <Icon size={18} />
            {label}
        </button>
    )
}

function ToggleItem({ title, description, defaultChecked }: { title: string, description: string, defaultChecked?: boolean }) {
    return (
        <div className="flex items-center justify-between py-2">
            <div>
                <p className="font-medium text-slate-900 dark:text-white">{title}</p>
                <p className="text-sm text-slate-500">{description}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
        </div>
    )
}

function TeamMember({ name, email, role }: { name: string, email: string, role: string }) {
    return (
        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
            <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                    {name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                    <div className="font-medium text-slate-900">{name}</div>
                    <div className="text-xs text-slate-500">{email}</div>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <span className="text-sm text-slate-600 bg-white px-2 py-1 rounded border">{role}</span>
                <button className="text-slate-400 hover:text-red-500 text-sm">Remove</button>
            </div>
        </div>
    )
}

function IntegrationItem({ name, description, icon, connected }: { name: string, description: string, icon: string, connected?: boolean }) {
    return (
        <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-slate-50 rounded-lg border flex items-center justify-center p-2">
                    <img src={icon} alt={name} className="w-full h-full object-contain" />
                </div>
                <div>
                    <div className="font-medium text-slate-900">{name}</div>
                    <div className="text-sm text-slate-500">{description}</div>
                </div>
            </div>
            <Button variant={connected ? "outline" : "default"} size="sm" className={connected ? "text-green-600 hover:text-green-700 border-green-200 hover:border-green-300 hover:bg-green-50" : "bg-blue-600 hover:bg-blue-700"}>
                {connected ? "Connected" : "Connect"}
            </Button>
        </div>
    )
}
