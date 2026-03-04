"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Bell, Shield, Plug, Mail, Building, Globe, Lock, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function HRSettingsPage() {
    const [activeTab, setActiveTab] = useState("general");

    // Form States
    const [companyName, setCompanyName] = useState("TechFlow Inc.");
    const [industry, setIndustry] = useState("Technology");
    const [companySize, setCompanySize] = useState("100-500 Employees");
    const [website, setWebsite] = useState("https://techflow.io");
    const [description, setDescription] = useState("We are a leading technology company focused on building the future of software.");

    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState("");

    const [notifications, setNotifications] = useState({
        newApplications: true,
        interviewReminders: true,
        candidateMessages: true,
        weeklyReports: false
    });
    const [isSavingPrefs, setIsSavingPrefs] = useState(false);
    const [prefsSaveMessage, setPrefsSaveMessage] = useState("");

    const handleSaveCompanyInfo = () => {
        setIsSaving(true);
        setSaveMessage("");

        // Simulate API Request
        setTimeout(() => {
            setIsSaving(false);
            setSaveMessage("Company details updated successfully!");
            setTimeout(() => setSaveMessage(""), 3000);
        }, 1200);
    };

    const handleSavePrefs = () => {
        setIsSavingPrefs(true);
        setPrefsSaveMessage("");
        setTimeout(() => {
            setIsSavingPrefs(false);
            setPrefsSaveMessage("Notification preferences saved!");
            setTimeout(() => setPrefsSaveMessage(""), 3000);
        }, 1200);
    };

    // Team Management State
    const [team, setTeam] = useState([
        { id: '1', name: "Sarah Connor", email: "sarah@techflow.io", role: "Admin" },
        { id: '2', name: "John Smith", email: "john@techflow.io", role: "Recruiter" },
        { id: '3', name: "Emily Chen", email: "emily@techflow.io", role: "Interviewer" }
    ]);
    const [isInviting, setIsInviting] = useState(false);
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteRole, setInviteRole] = useState("Interviewer");
    const [inviteName, setInviteName] = useState("");

    const handleInvite = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inviteEmail || !inviteName) return;

        const newMember = {
            id: Date.now().toString(),
            name: inviteName,
            email: inviteEmail,
            role: inviteRole
        };

        setTeam([...team, newMember]);
        setIsInviting(false);
        setInviteEmail("");
        setInviteName("");
    };

    const handleRemoveMember = (id: string) => {
        setTeam(team.filter(member => member.id !== id));
    };

    // Integrations State
    const [integrations, setIntegrations] = useState([
        { id: 'slack', name: "Slack", description: "Get hiring updates directly in your Slack channels.", icon: "https://cdn.brandfetch.io/slack.com/w/100/h/100/fallback/lettermark/icon", connected: true },
        { id: 'zoom', name: "Zoom", description: "Automatically generate Zoom links for interviews.", icon: "https://cdn.brandfetch.io/zoom.us/w/100/h/100/fallback/lettermark/icon", connected: false },
        { id: 'google_cal', name: "Google Calendar", description: "Sync interviews with your calendar.", icon: "https://cdn.brandfetch.io/google.com/w/100/h/100/fallback/lettermark/icon", connected: true }
    ]);
    const [connectingId, setConnectingId] = useState<string | null>(null);

    const handleToggleIntegration = (id: string, currentStatus: boolean) => {
        setConnectingId(id);

        // Simulate OAuth or API connection delay
        setTimeout(() => {
            setIntegrations(integrations.map(app =>
                app.id === id ? { ...app, connected: !currentStatus } : app
            ));
            setConnectingId(null);
        }, 1500);
    };

    // Security State
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
    const [passwordMessage, setPasswordMessage] = useState("");

    const handleUpdatePassword = () => {
        if (!currentPassword || !newPassword) return;

        setIsUpdatingPassword(true);
        setPasswordMessage("");

        // Simulate password update
        setTimeout(() => {
            setIsUpdatingPassword(false);
            setPasswordMessage("Password updated securely!");
            setCurrentPassword("");
            setNewPassword("");
            setTimeout(() => setPasswordMessage(""), 3000);
        }, 1500);
    };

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
                                    <Input
                                        id="companyName"
                                        value={companyName}
                                        onChange={(e) => setCompanyName(e.target.value)}
                                    />
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="industry">Industry</Label>
                                        <Input
                                            id="industry"
                                            value={industry}
                                            onChange={(e) => setIndustry(e.target.value)}
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="size">Company Size</Label>
                                        <Input
                                            id="size"
                                            value={companySize}
                                            onChange={(e) => setCompanySize(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="website">Website</Label>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                        <Input
                                            id="website"
                                            className="pl-9"
                                            value={website}
                                            onChange={(e) => setWebsite(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="description">About Company</Label>
                                    <textarea
                                        className="flex min-h-[120px] w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                        id="description"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex items-center justify-end gap-4 pt-4 border-t">
                                {saveMessage && (
                                    <p className="text-sm text-green-600 flex items-center gap-1 font-medium">
                                        <CheckCircle2 size={16} />
                                        {saveMessage}
                                    </p>
                                )}
                                <Button variant="outline">Cancel</Button>
                                <Button
                                    className="bg-blue-600 hover:bg-blue-700"
                                    onClick={handleSaveCompanyInfo}
                                    disabled={isSaving}
                                >
                                    {isSaving ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        "Save Changes"
                                    )}
                                </Button>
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
                                <ToggleItem
                                    title="New Applications"
                                    description="Receive an email when a candidate applies."
                                    checked={notifications.newApplications}
                                    onChange={(c) => setNotifications({ ...notifications, newApplications: c })}
                                />
                                <ToggleItem
                                    title="Interview Reminders"
                                    description="Get notified 1 hour before scheduled interviews."
                                    checked={notifications.interviewReminders}
                                    onChange={(c) => setNotifications({ ...notifications, interviewReminders: c })}
                                />
                                <ToggleItem
                                    title="Candidate Messages"
                                    description="Receive email notifications for new candidate messages."
                                    checked={notifications.candidateMessages}
                                    onChange={(c) => setNotifications({ ...notifications, candidateMessages: c })}
                                />
                                <ToggleItem
                                    title="Weekly Reports"
                                    description="Receive a weekly summary of hiring activities."
                                    checked={notifications.weeklyReports}
                                    onChange={(c) => setNotifications({ ...notifications, weeklyReports: c })}
                                />
                            </div>
                            <div className="flex items-center justify-end gap-4 pt-4 border-t">
                                {prefsSaveMessage && (
                                    <p className="text-sm text-green-600 flex items-center gap-1 font-medium">
                                        <CheckCircle2 size={16} />
                                        {prefsSaveMessage}
                                    </p>
                                )}
                                <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleSavePrefs} disabled={isSavingPrefs}>
                                    {isSavingPrefs ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        "Save Preferences"
                                    )}
                                </Button>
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
                                {!isInviting && (
                                    <Button className="gap-2" variant="outline" size="sm" onClick={() => setIsInviting(true)}>
                                        <Mail size={14} /> Invite Member
                                    </Button>
                                )}
                            </div>

                            {isInviting && (
                                <form onSubmit={handleInvite} className="bg-slate-50 border border-blue-100 rounded-lg p-4 space-y-4">
                                    <h4 className="text-sm font-semibold text-slate-900">Invite New Member</h4>
                                    <div className="grid md:grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="inviteName">Full Name</Label>
                                            <Input
                                                id="inviteName"
                                                placeholder="ex. Jane Doe"
                                                value={inviteName}
                                                onChange={e => setInviteName(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="inviteEmail">Email Address</Label>
                                            <Input
                                                id="inviteEmail"
                                                type="email"
                                                placeholder="jane@techflow.io"
                                                value={inviteEmail}
                                                onChange={e => setInviteEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="inviteRole">Role</Label>
                                            <select
                                                id="inviteRole"
                                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                value={inviteRole}
                                                onChange={e => setInviteRole(e.target.value)}
                                            >
                                                <option value="Admin">Admin</option>
                                                <option value="Recruiter">Recruiter</option>
                                                <option value="Interviewer">Interviewer</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 justify-end">
                                        <Button type="button" variant="ghost" size="sm" onClick={() => setIsInviting(false)}>Cancel</Button>
                                        <Button type="submit" size="sm" className="bg-blue-600 hover:bg-blue-700">Send Invite</Button>
                                    </div>
                                </form>
                            )}

                            <div className="space-y-4">
                                {team.length === 0 ? (
                                    <p className="text-center text-sm text-slate-400 py-4">No team members added yet.</p>
                                ) : (
                                    team.map(member => (
                                        <TeamMember
                                            key={member.id}
                                            name={member.name}
                                            email={member.email}
                                            role={member.role}
                                            onRemove={() => handleRemoveMember(member.id)}
                                        />
                                    ))
                                )}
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
                                {integrations.map(app => (
                                    <IntegrationItem
                                        key={app.id}
                                        name={app.name}
                                        description={app.description}
                                        icon={app.icon}
                                        connected={app.connected}
                                        isConnecting={connectingId === app.id}
                                        onToggle={() => handleToggleIntegration(app.id, app.connected)}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "security" && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">Security Settings</h3>
                                <p className="text-sm text-slate-500">Manage your password and security preferences.</p>
                            </div>
                            <div className="grid gap-4 max-w-sm">
                                <div className="grid gap-2">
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
                                <div className="grid gap-2">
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
                                <div className="flex items-center gap-4 mt-2">
                                    <Button
                                        className="w-fit bg-blue-600 hover:bg-blue-700"
                                        onClick={handleUpdatePassword}
                                        disabled={isUpdatingPassword || !currentPassword || !newPassword}
                                    >
                                        {isUpdatingPassword ? (
                                            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Updating...</>
                                        ) : "Update Password"}
                                    </Button>
                                    {passwordMessage && (
                                        <p className="text-sm text-green-600 flex items-center gap-1 font-medium">
                                            <CheckCircle2 size={16} />
                                            {passwordMessage}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function SettingsTab({ active, onClick, icon: Icon, label }: { active: boolean, onClick: () => void, icon: React.ElementType, label: string }) {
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

function ToggleItem({ title, description, defaultChecked, checked, onChange }: { title: string, description: string, defaultChecked?: boolean, checked?: boolean, onChange?: (checked: boolean) => void }) {
    return (
        <div className="flex items-center justify-between py-2">
            <div>
                <p className="font-medium text-slate-900 dark:text-white">{title}</p>
                <p className="text-sm text-slate-500">{description}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
                <input
                    type="checkbox"
                    defaultChecked={defaultChecked}
                    checked={checked}
                    onChange={(e) => onChange?.(e.target.checked)}
                    className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
        </div>
    )
}

function TeamMember({ name, email, role, onRemove }: { name: string, email: string, role: string, onRemove?: () => void }) {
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
                <button
                    className="text-slate-400 hover:text-red-500 text-sm transition-colors"
                    onClick={onRemove}
                >
                    Remove
                </button>
            </div>
        </div>
    )
}

function IntegrationItem({
    name,
    description,
    icon,
    connected,
    isConnecting,
    onToggle
}: {
    name: string;
    description: string;
    icon: string;
    connected?: boolean;
    isConnecting?: boolean;
    onToggle?: () => void;
}) {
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
            <Button
                variant={connected ? "outline" : "default"}
                size="sm"
                className={connected ? "text-green-600 hover:text-red-600 hover:bg-red-50 hover:border-red-200 border-green-200 bg-green-50 group" : "bg-blue-600 hover:bg-blue-700"}
                onClick={onToggle}
                disabled={isConnecting}
            >
                {isConnecting ? (
                    <><Loader2 size={14} className="animate-spin mr-1" /> {connected ? "Disconnecting..." : "Connecting..."}</>
                ) : connected ? (
                    <span className="group-hover:hidden flex items-center gap-1"><CheckCircle2 size={14} /> Connected</span>
                ) : "Connect"}
                {connected && !isConnecting && (
                    <span className="hidden group-hover:flex">Disconnect</span>
                )}
            </Button>
        </div>
    )
}
