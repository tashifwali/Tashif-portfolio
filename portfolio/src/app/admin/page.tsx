"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Lock,
  LogOut,
  FolderGit2,
  Brain,
  MessageSquare,
  Settings,
  Plus,
  Trash2,
  Edit2,
  Upload,
  Check,
  LayoutDashboard,
  Eye,
  EyeOff,
  FileText,
  Mail,
  User,
  KeyRound,
  Briefcase,
  Package,
  ShoppingCart,
  Hammer,
  Cpu,
  ShieldCheck,
} from "lucide-react";

interface Project {
  _id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
  featured: boolean;
  order: number;
  isActive?: boolean;
}

interface Skill {
  _id: string;
  name: string;
  category: string;
  proficiency: number;
  iconName: string;
  isActive?: boolean;
}

interface Message {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

interface SettingsConfig {
  title: string;
  subtitle: string;
  bioText: string;
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
  };
  resumeUrl: string;
}

interface Experience {
  _id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  iconType: string;
  order: number;
  isActive?: boolean;
}

export default function AdminPage() {
  const router = useRouter();
  
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Tab navigation
  const [activeTab, setActiveTab] = useState<"dashboard" | "projects" | "skills" | "messages" | "settings" | "experience">("dashboard");

  // Data lists
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [settings, setSettings] = useState<SettingsConfig>({
    title: "",
    subtitle: "",
    bioText: "",
    socialLinks: { github: "", linkedin: "", twitter: "", email: "" },
    resumeUrl: "",
  });

  // Loading states
  const [dataLoading, setDataLoading] = useState(true);

  // Form states
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [editingSkill, setEditingSkill] = useState<Partial<Skill> | null>(null);
  const [editingExperience, setEditingExperience] = useState<Partial<Experience> | null>(null);
  const [uploadLoading, setUploadLoading] = useState<Record<string, boolean>>({});

  // Credentials change state
  const [credCurrentPassword, setCredCurrentPassword] = useState("");
  const [credNewUsername, setCredNewUsername] = useState("");
  const [credNewPassword, setCredNewPassword] = useState("");
  const [credConfirmPassword, setCredConfirmPassword] = useState("");
  const [credError, setCredError] = useState("");
  const [credSuccess, setCredSuccess] = useState("");
  const [credLoading, setCredLoading] = useState(false);

  // check auth status
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (res.ok && data.authenticated) {
          setIsAuthenticated(true);
          fetchDashboardData();
        } else {
          setIsAuthenticated(false);
        }
      } catch (err) {
        setIsAuthenticated(false);
      }
    }
    checkAuth();
  }, []);

  const fetchDashboardData = async () => {
    setDataLoading(true);
    try {
      const [projRes, skillRes, msgRes, settRes, expRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/skills"),
        fetch("/api/messages"),
        fetch("/api/settings"),
        fetch("/api/experience"),
      ]);

      const [projData, skillData, msgData, settData, expData] = await Promise.all([
        projRes.json(),
        skillRes.json(),
        msgRes.json(),
        settRes.json(),
        expRes.json(),
      ]);

      if (projData.success) setProjects(projData.projects);
      if (skillData.success) setSkills(skillData.skills);
      if (msgData.success) setMessages(msgData.messages);
      if (settData.success) setSettings(settData.settings);
      if (expData.success) setExperiences(expData.experiences);
    } catch (err) {
      console.error("Failed to load dashboard data", err);
    } finally {
      setDataLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setAuthError("All fields are required");
      return;
    }
    setAuthLoading(true);
    setAuthError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setIsAuthenticated(true);
        fetchDashboardData();
      } else {
        setAuthError(data.error || "Login failed");
      }
    } catch (err) {
      setAuthError("Network error occurred");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setIsAuthenticated(false);
      router.push("/");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  // Image & File Uploader
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadLoading((prev) => ({ ...prev, [fieldName]: true }));
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.success) {
        callback(data.url);
      } else {
        alert(data.error || "File upload failed");
      }
    } catch (err) {
      alert("Error uploading file");
    } finally {
      setUploadLoading((prev) => ({ ...prev, [fieldName]: false }));
    }
  };

  // Project CRUD Actions
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    const method = editingProject._id ? "PUT" : "POST";
    const url = editingProject._id ? `/api/projects/${editingProject._id}` : "/api/projects";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProject),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setEditingProject(null);
        fetchDashboardData();
      } else {
        alert(data.error || "Failed to save project");
      }
    } catch (err) {
      alert("Error saving project");
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchDashboardData();
      } else {
        alert("Delete failed");
      }
    } catch (err) {
      alert("Error deleting project");
    }
  };

  const handleToggleProjectVisibility = async (proj: Project) => {
    try {
      const updatedActive = proj.isActive === false ? true : false;
      const res = await fetch(`/api/projects/${proj._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: updatedActive }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setProjects((prev) => prev.map((p) => (p._id === proj._id ? { ...p, isActive: updatedActive } : p)));
      } else {
        alert(data.error || "Failed to update project status");
      }
    } catch (err) {
      alert("Error toggling project status");
    }
  };

  // Skill CRUD Actions
  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill) return;

    const method = editingSkill._id ? "PUT" : "POST";
    const url = editingSkill._id ? `/api/skills/${editingSkill._id}` : "/api/skills";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingSkill),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setEditingSkill(null);
        fetchDashboardData();
      } else {
        alert(data.error || "Failed to save skill");
      }
    } catch (err) {
      alert("Error saving skill");
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!confirm("Are you sure you want to delete this skill?")) return;

    try {
      const res = await fetch(`/api/skills/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchDashboardData();
      } else {
        alert("Delete failed");
      }
    } catch (err) {
      alert("Error deleting skill");
    }
  };

  const handleToggleSkillVisibility = async (skill: Skill) => {
    try {
      const updatedActive = skill.isActive === false ? true : false;
      const res = await fetch(`/api/skills/${skill._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: updatedActive }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSkills((prev) => prev.map((s) => (s._id === skill._id ? { ...s, isActive: updatedActive } : s)));
      } else {
        alert(data.error || "Failed to update skill status");
      }
    } catch (err) {
      alert("Error toggling skill status");
    }
  };

  // Experience CRUD Actions
  const handleSaveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExperience) return;

    const method = editingExperience._id ? "PUT" : "POST";
    const url = editingExperience._id ? `/api/experience/${editingExperience._id}` : "/api/experience";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingExperience),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setEditingExperience(null);
        fetchDashboardData();
      } else {
        alert(data.error || "Failed to save experience");
      }
    } catch (err) {
      alert("Error saving experience");
    }
  };

  const handleDeleteExperience = async (id: string) => {
    if (!confirm("Are you sure you want to delete this experience?")) return;

    try {
      const res = await fetch(`/api/experience/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchDashboardData();
      } else {
        alert("Delete failed");
      }
    } catch (err) {
      alert("Error deleting experience");
    }
  };

  const handleToggleExperienceVisibility = async (exp: Experience) => {
    try {
      const updatedActive = exp.isActive === false ? true : false;
      const res = await fetch(`/api/experience/${exp._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: updatedActive }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setExperiences((prev) => prev.map((e) => (e._id === exp._id ? { ...e, isActive: updatedActive } : e)));
      } else {
        alert(data.error || "Failed to update experience status");
      }
    } catch (err) {
      alert("Error toggling experience status");
    }
  };

  // Message Actions
  const handleToggleMessageRead = async (id: string, currentReadStatus: boolean) => {
    try {
      const res = await fetch(`/api/messages/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: !currentReadStatus }),
      });
      if (res.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error("Failed to update message status", err);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return;

    try {
      const res = await fetch(`/api/messages/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error("Failed to delete message", err);
    }
  };

  // Settings Actions
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        alert("Settings saved successfully!");
        fetchDashboardData();
      } else {
        alert("Failed to save settings");
      }
    } catch (err) {
      alert("Error saving settings");
    }
  };

  // Credentials Actions
  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setCredError("");
    setCredSuccess("");

    if (!credCurrentPassword) {
      setCredError("Current password is required");
      return;
    }
    if (!credNewUsername && !credNewPassword) {
      setCredError("Enter a new username or new password to update");
      return;
    }
    if (credNewPassword && credNewPassword !== credConfirmPassword) {
      setCredError("New passwords do not match");
      return;
    }
    if (credNewPassword && credNewPassword.length < 6) {
      setCredError("New password must be at least 6 characters");
      return;
    }

    setCredLoading(true);
    try {
      const res = await fetch("/api/auth/credentials", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: credCurrentPassword,
          newUsername: credNewUsername || undefined,
          newPassword: credNewPassword || undefined,
        }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setCredSuccess(data.message || "Credentials updated successfully!");
        setCredCurrentPassword("");
        setCredNewUsername("");
        setCredNewPassword("");
        setCredConfirmPassword("");
      } else {
        setCredError(data.error || "Failed to update credentials");
      }
    } catch (err) {
      setCredError("Network error occurred");
    } finally {
      setCredLoading(false);
    }
  };

  // Render Loader
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-[#d4af37] admin-dark">
        <div className="w-8 h-8 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin mb-4" />
        <span className="font-mono text-xs uppercase tracking-widest">Checking Authentication...</span>
      </div>
    );
  }

  // Render Login Panel
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6 relative overflow-hidden admin-dark">
        {/* Background grids */}
        <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
        <div className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-[#aa7c11]/3 blur-[120px] pointer-events-none" />

        <div className="w-full max-w-md glass-panel p-8 rounded-lg border border-[#d4af37]/10 shadow-[0_0_30px_rgba(212, 175, 55,0.05)] relative z-10">
          <div className="flex flex-col items-center mb-8">
            <div className="p-3 rounded-full bg-[#d4af37]/5 border border-[#d4af37]/15 text-[#d4af37] mb-4">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-display font-black text-white text-center">
              SECURE ACCESS
            </h2>
            <p className="text-white font-mono text-[10px] uppercase mt-1">
              Admin Gateway Terminal
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {authError && (
              <div className="p-3 rounded bg-red-950/20 border border-red-500/20 text-red-400 text-xs font-mono">
                {authError}
              </div>
            )}

            {authError && authError.includes("Database connection failed") && (
              <div className="p-4 rounded bg-amber-950/20 border border-amber-500/30 text-amber-300 text-xs font-mono space-y-2">
                <div className="font-bold uppercase tracking-wider flex items-center gap-1.5 text-amber-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  Database Connection Guide
                </div>
                <p className="text-[11px] leading-relaxed text-white">
                  The application is unable to reach MongoDB. To resolve this:
                </p>
                <ul className="list-disc pl-4 space-y-1 text-[10px] text-white">
                  <li>Ensure your MongoDB service is running if hosting locally.</li>
                  <li>Check that your <code className="text-white">MONGODB_URI</code> is defined in your root <code className="text-white">.env</code> file.</li>
                  <li>If using MongoDB Atlas, check your network IP access list (whitelist) to verify your current IP can connect.</li>
                  <li>Verify connection string formatting, username, and password credentials.</li>
                </ul>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                Username / Call-Sign
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-white absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Enter administrator identity..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#0a0a0a]/70 border border-white/5 focus:border-[#d4af37] focus:shadow-[0_0_10px_rgba(212, 175, 55,0.1)] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                Authorization Token / Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-white absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder="Enter access code..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#0a0a0a]/70 border border-white/5 focus:border-[#aa7c11] focus:shadow-[0_0_10px_rgba(170, 124, 17,0.1)] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full px-6 py-3.5 rounded font-mono text-xs font-bold text-[#0a0a0a] bg-gradient-to-r from-[#d4af37] to-[#aa7c11] hover:shadow-[0_0_20px_rgba(212, 175, 55,0.3)] disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              {authLoading ? (
                <span className="w-4 h-4 border-2 border-[#0a0a0a] border-t-transparent rounded-full animate-spin" />
              ) : (
                "INITIALIZE SESSION"
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Render Admin Main Panel
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col md:flex-row relative admin-dark">
      {/* Background Grids */}
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none z-0" />

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#0a0a0a] border-b md:border-b-0 md:border-r border-white/5 flex-shrink-0 flex flex-col justify-between z-10 relative">
        <div>
          {/* Brand header */}
          <div className="p-6 border-b border-white/5 flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#d4af37] animate-pulse" />
            <span className="font-display font-black text-sm tracking-widest text-white uppercase">
              Admin console
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            <button
              onClick={() => { setActiveTab("dashboard"); setEditingProject(null); setEditingSkill(null); setEditingExperience(null); }}
              className={`w-full p-3 rounded flex items-center gap-3 font-mono text-xs transition-smooth ${
                activeTab === "dashboard" ? "bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/10" : "text-white hover:text-white hover:bg-white/3"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" /> DASHBOARD_STATS
            </button>
            <button
              onClick={() => { setActiveTab("projects"); setEditingProject(null); setEditingSkill(null); setEditingExperience(null); }}
              className={`w-full p-3 rounded flex items-center gap-3 font-mono text-xs transition-smooth ${
                activeTab === "projects" ? "bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/10" : "text-white hover:text-white hover:bg-white/3"
              }`}
            >
              <FolderGit2 className="w-4 h-4" /> MANAGE_PROJECTS
            </button>
            <button
              onClick={() => { setActiveTab("skills"); setEditingProject(null); setEditingSkill(null); setEditingExperience(null); }}
              className={`w-full p-3 rounded flex items-center gap-3 font-mono text-xs transition-smooth ${
                activeTab === "skills" ? "bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/10" : "text-white hover:text-white hover:bg-white/3"
              }`}
            >
              <Brain className="w-4 h-4" /> MANAGE_SKILLS
            </button>
            <button
              onClick={() => { setActiveTab("experience"); setEditingProject(null); setEditingSkill(null); setEditingExperience(null); }}
              className={`w-full p-3 rounded flex items-center gap-3 font-mono text-xs transition-smooth ${
                activeTab === "experience" ? "bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/10" : "text-white hover:text-white hover:bg-white/3"
              }`}
            >
              <Briefcase className="w-4 h-4" /> MANAGE_TIMELINE
            </button>
            <button
              onClick={() => { setActiveTab("messages"); setEditingProject(null); setEditingSkill(null); setEditingExperience(null); }}
              className={`w-full p-3 rounded flex items-center gap-3 font-mono text-xs transition-smooth ${
                activeTab === "messages" ? "bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/10" : "text-white hover:text-white hover:bg-white/3"
              }`}
            >
              <MessageSquare className="w-4 h-4" /> INBOX_MESSAGES
              {messages.filter(m => !m.read).length > 0 && (
                <span className="ml-auto px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-[#d4af37] text-[#0a0a0a]">
                  {messages.filter(m => !m.read).length}
                </span>
              )}
            </button>
            <button
              onClick={() => { setActiveTab("settings"); setEditingProject(null); setEditingSkill(null); setEditingExperience(null); }}
              className={`w-full p-3 rounded flex items-center gap-3 font-mono text-xs transition-smooth ${
                activeTab === "settings" ? "bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/10" : "text-white hover:text-white hover:bg-white/3"
              }`}
            >
              <Settings className="w-4 h-4" /> PORTFOLIO_SETTINGS
            </button>
          </nav>
        </div>

        {/* User logout control */}
        <div className="p-4 border-t border-white/5">
          <div className="p-3 bg-white/3 rounded mb-4 flex items-center gap-3">
            <div className="p-1.5 rounded-full bg-[#aa7c11]/10 border border-[#aa7c11]/20 text-[#aa7c11]">
              <User className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <div className="text-[10px] font-mono text-white uppercase tracking-widest">Active Admin</div>
              <div className="text-xs font-semibold text-white truncate">tashif_wali</div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full p-3 rounded hover:bg-red-950/15 border border-transparent hover:border-red-900/30 text-white hover:text-red-400 flex items-center gap-3 font-mono text-xs transition-smooth"
          >
            <LogOut className="w-4 h-4" /> TERMINATE_SESSION
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:p-10 z-10 relative overflow-y-auto max-h-screen">
        {dataLoading ? (
          <div className="h-full flex items-center justify-center text-white">
            <div className="w-6 h-6 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin mr-3" />
            <span className="font-mono text-xs uppercase tracking-wider">Synchronizing Node Data...</span>
          </div>
        ) : (
          <>
            {/* TAB: DASHBOARD */}
            {activeTab === "dashboard" && (
              <div className="space-y-8 max-w-5xl mx-auto">
                <div>
                  <h1 className="text-3xl font-display font-black text-white uppercase">Terminal Dashboard</h1>
                  <p className="text-white font-mono text-xs mt-1">// GENERAL_SYSTEM_STATISTICS</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="p-6 rounded glass-card border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="text-3xl font-display font-black text-white">{projects.length}</div>
                      <div className="text-[10px] font-mono text-white uppercase tracking-widest mt-1">Total Projects</div>
                    </div>
                    <FolderGit2 className="w-10 h-10 text-[#d4af37]/40" />
                  </div>
                  <div className="p-6 rounded glass-card border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="text-3xl font-display font-black text-white">{skills.length}</div>
                      <div className="text-[10px] font-mono text-white uppercase tracking-widest mt-1">Total Skills</div>
                    </div>
                    <Brain className="w-10 h-10 text-[#aa7c11]/40" />
                  </div>
                  <div className="p-6 rounded glass-card border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="text-3xl font-display font-black text-white">
                        {messages.filter((m) => !m.read).length}
                      </div>
                      <div className="text-[10px] font-mono text-white uppercase tracking-widest mt-1">Unread Inbox</div>
                    </div>
                    <MessageSquare className="w-10 h-10 text-[#d4af37]/40" />
                  </div>
                  <div className="p-6 rounded glass-card border border-white/5 flex justify-between items-center">
                    <div>
                      <div className="text-3xl font-display font-black text-white">ONLINE</div>
                      <div className="text-[10px] font-mono text-white uppercase tracking-widest mt-1">Database Sync</div>
                    </div>
                    <Check className="w-10 h-10 text-emerald-500/40" />
                  </div>
                </div>

                {/* Recent submissions / messages */}
                <div className="glass-panel rounded-lg border border-white/5 p-8 md:p-10">
                  <h2 className="text-lg font-display font-semibold text-white mb-4">// RECENT_CLIENT_INBOX</h2>
                  {messages.length === 0 ? (
                    <p className="text-white font-mono text-xs">Inbox container is currently empty.</p>
                  ) : (
                    <div className="divide-y divide-white/5">
                      {messages.slice(0, 4).map((msg) => (
                        <div key={msg._id} className="py-4 flex justify-between items-start gap-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-white text-xs font-bold">{msg.name}</span>
                              <span className="text-white text-[10px] font-mono">&lt;{msg.email}&gt;</span>
                            </div>
                            <p className="text-[#d4af37] text-xs font-mono mt-1 font-semibold">{msg.subject}</p>
                            <p className="text-white text-xs mt-1 max-w-xl truncate">{msg.message}</p>
                          </div>
                          <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${msg.read ? "bg-white/5 text-white" : "bg-[#d4af37]/10 text-[#d4af37]"}`}>
                            {msg.read ? "READ" : "UNREAD"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB: PROJECTS */}
            {activeTab === "projects" && (
              <div className="space-y-8 max-w-5xl mx-auto">
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-3xl font-display font-black text-white uppercase">Project Management</h1>
                    <p className="text-white font-mono text-xs mt-1">// CRUD_DATABASE_OPERATIONS</p>
                  </div>
                  {!editingProject && (
                    <button
                      onClick={() =>
                        setEditingProject({
                          title: "",
                          description: "",
                          technologies: [],
                          githubUrl: "",
                          liveUrl: "",
                          imageUrl: "",
                          featured: false,
                          order: projects.length,
                        })
                      }
                      className="px-4 py-2 text-xs font-mono rounded bg-gradient-to-r from-[#d4af37] to-[#aa7c11] text-[#0a0a0a] font-bold hover:shadow-[0_0_15px_rgba(212, 175, 55,0.2)] flex items-center gap-1.5 transition-all"
                    >
                      <Plus className="w-4 h-4" /> ADD_PROJECT
                    </button>
                  )}
                </div>

                {editingProject ? (
                  /* Project Form */
                  <form onSubmit={handleSaveProject} className="glass-panel p-8 md:p-10 rounded-lg border border-white/5 space-y-6">
                    <h2 className="text-lg font-display font-bold text-white uppercase mb-4">
                      {editingProject._id ? "Edit Project" : "Create New Project"}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          Project Title
                        </label>
                        <input
                          type="text"
                          value={editingProject.title || ""}
                          onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          Display Order
                        </label>
                        <input
                          type="number"
                          value={editingProject.order ?? 0}
                          onChange={(e) => setEditingProject({ ...editingProject, order: Number(e.target.value) })}
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                        Description
                      </label>
                      <textarea
                        value={editingProject.description || ""}
                        onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                        rows={4}
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth resize-none"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          GitHub Repository Url
                        </label>
                        <input
                          type="url"
                          value={editingProject.githubUrl || ""}
                          onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          Live Production Url
                        </label>
                        <input
                          type="url"
                          value={editingProject.liveUrl || ""}
                          onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          Technology Tags (comma separated)
                        </label>
                        <input
                          type="text"
                          placeholder="React, Node.js, MongoDB"
                          value={editingProject.technologies?.join(", ") || ""}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              technologies: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                            })
                          }
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest flex justify-between">
                          <span>Project Image Link</span>
                          {uploadLoading["projectImage"] && <span className="text-[#d4af37] animate-pulse">UPLOADING...</span>}
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="/uploads/... or https://..."
                            value={editingProject.imageUrl || ""}
                            onChange={(e) => setEditingProject({ ...editingProject, imageUrl: e.target.value })}
                            className="flex-grow px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                          />
                          <label className="px-4 py-2.5 border border-white/5 hover:border-white/20 bg-white/3 hover:bg-white/5 rounded text-xs font-mono text-white hover:text-white cursor-pointer flex items-center justify-center gap-1.5 transition-smooth">
                            <Upload className="w-4 h-4" /> UPLOAD
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                handleFileUpload(e, "projectImage", (url) =>
                                  setEditingProject({ ...editingProject, imageUrl: url })
                                )
                              }
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-x-6 gap-y-2 py-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="featured"
                          checked={editingProject.featured || false}
                          onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                          className="rounded bg-[#0a0a0a] border border-white/5 text-[#d4af37] focus:ring-0 focus:ring-offset-0 cursor-pointer"
                        />
                        <label htmlFor="featured" className="text-xs font-mono text-white cursor-pointer select-none">
                          Mark project as Featured on homepage
                        </label>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="project-active"
                          checked={editingProject.isActive !== false}
                          onChange={(e) => setEditingProject({ ...editingProject, isActive: e.target.checked })}
                          className="rounded bg-[#0a0a0a] border border-white/5 text-[#d4af37] focus:ring-0 focus:ring-offset-0 cursor-pointer"
                        />
                        <label htmlFor="project-active" className="text-xs font-mono text-white cursor-pointer select-none">
                          Display on Frontend
                        </label>
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-white/5">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded font-mono text-xs font-bold text-[#0a0a0a] bg-[#d4af37] hover:shadow-[0_0_15px_rgba(212, 175, 55,0.3)] transition-smooth"
                      >
                        SAVE_PROJECT
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingProject(null)}
                        className="px-6 py-2.5 rounded border border-white/10 font-mono text-xs text-white hover:text-white hover:bg-white/3 transition-smooth"
                      >
                        CANCEL
                      </button>
                    </div>
                  </form>
                ) : (
                  /* Projects Listing */
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {projects.map((proj) => (
                      <div key={proj._id} className={`glass-panel p-6 md:p-8 rounded-lg border flex gap-4 ${proj.isActive === false ? 'border-dashed border-white/10' : 'border-white/5'}`}>
                        {proj.imageUrl && (
                          <div className={`w-24 h-24 rounded overflow-hidden border border-white/5 flex-shrink-0 ${proj.isActive === false ? 'opacity-40' : ''}`}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={proj.imageUrl} alt={proj.title} className="w-full h-full object-cover" />
                          </div>
                        )}
                        <div className="flex-grow overflow-hidden flex flex-col justify-between">
                          <div className={proj.isActive === false ? 'opacity-40' : ''}>
                            <div className="flex justify-between items-start gap-2">
                              <h3 className="text-white font-display font-bold text-base truncate">{proj.title}</h3>
                              <span className="text-[10px] font-mono text-white">Order: {proj.order}</span>
                            </div>
                            <p className="text-white text-xs line-clamp-2 mt-1 leading-relaxed">{proj.description}</p>
                          </div>

                          <div className="flex items-center gap-4 pt-3 mt-3 border-t border-white/5">
                            <button
                              onClick={() => handleToggleProjectVisibility(proj)}
                              className={`text-xs font-mono flex items-center gap-1 transition-smooth ${proj.isActive === false ? 'text-white/40 hover:text-white' : 'text-white hover:text-[#d4af37]'}`}
                            >
                              {proj.isActive === false ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                              {proj.isActive === false ? "Hidden" : "Visible"}
                            </button>
                            <button
                              onClick={() => setEditingProject(proj)}
                              className="text-xs font-mono text-[#d4af37] hover:text-white flex items-center gap-1 transition-smooth"
                            >
                              <Edit2 className="w-3.5 h-3.5" /> Edit
                            </button>
                            <button
                              onClick={() => handleDeleteProject(proj._id)}
                              className="text-xs font-mono text-red-500 hover:text-red-400 flex items-center gap-1 transition-smooth"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Delete
                            </button>
                            {proj.featured && (
                              <span className="ml-auto text-[9px] font-mono text-[#d4af37] border border-[#d4af37]/20 bg-[#d4af37]/5 px-1.5 py-0.5 rounded-sm">
                                FEATURED
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                    {projects.length === 0 && (
                      <p className="text-white font-mono text-xs col-span-2 py-8">No projects currently loaded in the database.</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TAB: SKILLS */}
            {activeTab === "skills" && (
              <div className="space-y-8 max-w-5xl mx-auto">
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-3xl font-display font-black text-white uppercase">Skill Management</h1>
                    <p className="text-white font-mono text-xs mt-1">// CRUD_DATABASE_OPERATIONS</p>
                  </div>
                  {!editingSkill && (
                    <button
                      onClick={() =>
                        setEditingSkill({
                          name: "",
                          category: "Languages",
                          proficiency: 80,
                          iconName: "",
                        })
                      }
                      className="px-4 py-2 text-xs font-mono rounded bg-gradient-to-r from-[#d4af37] to-[#aa7c11] text-[#0a0a0a] font-bold hover:shadow-[0_0_15px_rgba(212, 175, 55,0.2)] flex items-center gap-1.5 transition-all"
                    >
                      <Plus className="w-4 h-4" /> ADD_SKILL
                    </button>
                  )}
                </div>

                {editingSkill ? (
                  /* Skill Form */
                  <form onSubmit={handleSaveSkill} className="glass-panel p-6 rounded border border-white/5 space-y-6 max-w-xl">
                    <h2 className="text-lg font-display font-bold text-white uppercase mb-4">
                      {editingSkill._id ? "Edit Skill" : "Create New Skill"}
                    </h2>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                        Skill Name
                      </label>
                      <input
                        type="text"
                        value={editingSkill.name || ""}
                        onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          Category
                        </label>
                        <select
                          value={editingSkill.category || "Languages"}
                          onChange={(e) => setEditingSkill({ ...editingSkill, category: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white focus:outline-none transition-smooth"
                        >
                          <option value="Languages">Languages</option>
                          <option value="Frontend">Frontend</option>
                          <option value="Backend">Backend</option>
                          <option value="Development">Development</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          Proficiency Level ({editingSkill.proficiency || 80}%)
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={editingSkill.proficiency || 80}
                          onChange={(e) => setEditingSkill({ ...editingSkill, proficiency: Number(e.target.value) })}
                          className="w-full accent-[#d4af37] py-2 bg-transparent cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 py-2">
                      <input
                        type="checkbox"
                        id="skill-active"
                        checked={editingSkill.isActive !== false}
                        onChange={(e) => setEditingSkill({ ...editingSkill, isActive: e.target.checked })}
                        className="rounded bg-[#0a0a0a] border border-white/5 text-[#d4af37] focus:ring-0 focus:ring-offset-0 cursor-pointer"
                      />
                      <label htmlFor="skill-active" className="text-xs font-mono text-white cursor-pointer select-none">
                        Display Skill on Frontend
                      </label>
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-white/5">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded font-mono text-xs font-bold text-[#0a0a0a] bg-[#d4af37] hover:shadow-[0_0_15px_rgba(212, 175, 55,0.3)] transition-smooth"
                      >
                        SAVE_SKILL
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingSkill(null)}
                        className="px-6 py-2.5 rounded border border-white/10 font-mono text-xs text-white hover:text-white hover:bg-white/3 transition-smooth"
                      >
                        CANCEL
                      </button>
                    </div>
                  </form>
                ) : (
                  /* Skills Table / List */
                  <div className="glass-panel rounded-lg border border-white/5 overflow-hidden">
                    <div className="px-6 md:px-8 py-4 bg-white/3 border-b border-white/5 grid grid-cols-4 font-mono text-[10px] text-white uppercase tracking-widest">
                      <span>Skill Name</span>
                      <span>Category</span>
                      <span>Proficiency</span>
                      <span className="text-right">Actions</span>
                    </div>

                    <div className="divide-y divide-white/5">
                      {skills.map((skill) => (
                        <div key={skill._id} className="px-6 md:px-8 py-4 grid grid-cols-4 items-center text-xs font-mono">
                          <span className={`text-white font-semibold ${skill.isActive === false ? 'opacity-40' : ''}`}>{skill.name}</span>
                          <span className={`text-white ${skill.isActive === false ? 'opacity-40' : ''}`}>{skill.category}</span>
                          <div className={`flex items-center gap-2 ${skill.isActive === false ? 'opacity-40' : ''}`}>
                            <span className="text-[#d4af37] font-bold">{skill.proficiency}%</span>
                            <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden hidden sm:block">
                              <div className="h-full bg-[#d4af37]" style={{ width: `${skill.proficiency}%` }} />
                            </div>
                          </div>
                          <div className="text-right flex items-center justify-end gap-3">
                            <button
                              onClick={() => handleToggleSkillVisibility(skill)}
                              className={`transition-smooth ${skill.isActive === false ? 'text-white/40 hover:text-white' : 'text-[#d4af37] hover:text-white'}`}
                              title={skill.isActive === false ? "Show on frontend" : "Hide from frontend"}
                            >
                              {skill.isActive === false ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                            <button onClick={() => setEditingSkill(skill)} className="text-white hover:text-[#d4af37]">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeleteSkill(skill._id)} className="text-white hover:text-red-500">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                      {skills.length === 0 && (
                        <p className="text-white font-mono text-xs p-6">No skills currently loaded in the database.</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB: INBOX MESSAGES */}
            {activeTab === "messages" && (
              <div className="space-y-8 max-w-5xl mx-auto">
                <div>
                  <h1 className="text-3xl font-display font-black text-white uppercase">Client Transmissions</h1>
                  <p className="text-white font-mono text-xs mt-1">// CONTACT_FORM_SUBMISSIONS_LOG</p>
                </div>

                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg._id}
                      className={`p-6 rounded border transition-smooth ${
                        msg.read ? "glass-card border-white/5 opacity-80" : "glass-panel border-[#d4af37]/10 shadow-[0_0_15px_rgba(0,245,255,0.02)]"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-white font-bold text-sm">{msg.name}</span>
                            <a href={`mailto:${msg.email}`} className="text-white font-mono text-xs hover:text-[#d4af37]">
                              &lt;{msg.email}&gt;
                            </a>
                          </div>
                          <span className="text-white font-mono text-[9px]">
                            Received: {new Date(msg.createdAt).toLocaleString()}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggleMessageRead(msg._id, msg.read)}
                            className={`px-3 py-1 rounded font-mono text-[9px] font-bold border transition-smooth ${
                              msg.read
                                ? "border-white/10 text-white hover:text-white hover:bg-white/3"
                                : "border-[#d4af37]/30 text-[#d4af37] hover:bg-[#d4af37]/10"
                            }`}
                          >
                            {msg.read ? "MARK UNREAD" : "MARK READ"}
                          </button>
                          <button
                            onClick={() => handleDeleteMessage(msg._id)}
                            className="p-1 text-white hover:text-red-500 border border-transparent hover:border-red-950/20 hover:bg-red-950/10 rounded transition-smooth"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="pl-2 border-l border-white/10">
                        <div className="text-xs font-mono text-white mb-2">
                          <span className="text-[#aa7c11]">Subject:</span> {msg.subject}
                        </div>
                        <p className="text-white text-xs md:text-sm leading-relaxed whitespace-pre-line select-text">
                          {msg.message}
                        </p>
                      </div>
                    </div>
                  ))}

                  {messages.length === 0 && (
                    <p className="text-white font-mono text-xs py-8">Inbox is currently empty.</p>
                  )}
                </div>
              </div>
            )}

            {/* TAB: PORTFOLIO SETTINGS */}
            {activeTab === "settings" && (
              <div className="space-y-8 max-w-5xl mx-auto">
                <div>
                  <h1 className="text-3xl font-display font-black text-white uppercase">Portfolio Configuration</h1>
                  <p className="text-white font-mono text-xs mt-1">// EDIT_GLOBAL_VARIABLES</p>
                </div>

                <form onSubmit={handleSaveSettings} className="glass-panel p-8 md:p-10 rounded-lg border border-white/5 space-y-6 max-w-3xl mx-auto">
                  
                  {/* Bio details */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                      Biography Text
                    </label>
                    <textarea
                      value={settings.bioText || ""}
                      onChange={(e) => setSettings({ ...settings, bioText: e.target.value })}
                      rows={5}
                      className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth resize-none"
                      required
                    />
                  </div>

                  {/* Resume details */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono text-white uppercase tracking-widest flex justify-between">
                      <span>Resume File URL (PDF)</span>
                      {uploadLoading["resumeFile"] && <span className="text-[#d4af37] animate-pulse">UPLOADING...</span>}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="/uploads/... or https://..."
                        value={settings.resumeUrl || ""}
                        onChange={(e) => setSettings({ ...settings, resumeUrl: e.target.value })}
                        className="flex-grow px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                      />
                      <label className="px-4 py-2.5 border border-white/5 hover:border-white/20 bg-white/3 hover:bg-white/5 rounded text-xs font-mono text-white hover:text-white cursor-pointer flex items-center justify-center gap-1.5 transition-smooth">
                        <Upload className="w-4 h-4" /> UPLOAD
                        <input
                          type="file"
                          accept=".pdf"
                          onChange={(e) =>
                            handleFileUpload(e, "resumeFile", (url) =>
                              setSettings({ ...settings, resumeUrl: url })
                            )
                          }
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Social links */}
                  <h3 className="text-white font-display font-bold text-sm tracking-wider uppercase pt-4 border-t border-white/5">
                    Social Connections
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                        GitHub Profile
                      </label>
                      <input
                        type="url"
                        value={settings.socialLinks?.github || ""}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            socialLinks: { ...settings.socialLinks, github: e.target.value },
                          })
                        }
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                        LinkedIn Profile
                      </label>
                      <input
                        type="url"
                        value={settings.socialLinks?.linkedin || ""}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            socialLinks: { ...settings.socialLinks, linkedin: e.target.value },
                          })
                        }
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                        Twitter Profile
                      </label>
                      <input
                        type="url"
                        value={settings.socialLinks?.twitter || ""}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            socialLinks: { ...settings.socialLinks, twitter: e.target.value },
                          })
                        }
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                        Contact Email Link
                      </label>
                      <input
                        type="email"
                        value={settings.socialLinks?.email || ""}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            socialLinks: { ...settings.socialLinks, email: e.target.value },
                          })
                        }
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 px-6 py-3 rounded font-mono text-xs font-bold text-[#0a0a0a] bg-[#d4af37] hover:shadow-[0_0_15px_rgba(212, 175, 55,0.3)] transition-smooth"
                  >
                    SAVE_CONFIGURATION
                  </button>

                </form>

                {/* Credentials Change Section */}
                <div className="glass-panel p-8 md:p-10 rounded-lg border border-white/5 space-y-6 max-w-3xl mx-auto mt-10">
                  <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                    <div className="p-2.5 rounded bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37]">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-white font-display font-bold text-lg tracking-wider uppercase">
                        Change Login Credentials
                      </h3>
                      <p className="text-white/50 font-mono text-[10px] uppercase mt-0.5">
                        // UPDATE_USERNAME_AND_PASSWORD
                      </p>
                    </div>
                  </div>

                  {credError && (
                    <div className="p-3 rounded bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-xs">
                      ⚠ {credError}
                    </div>
                  )}
                  {credSuccess && (
                    <div className="p-3 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs">
                      ✓ {credSuccess}
                    </div>
                  )}

                  <form onSubmit={handleUpdateCredentials} className="space-y-6">
                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                        Current Password <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="password"
                        value={credCurrentPassword}
                        onChange={(e) => setCredCurrentPassword(e.target.value)}
                        placeholder="Enter your current password"
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          New Username
                        </label>
                        <input
                          type="text"
                          value={credNewUsername}
                          onChange={(e) => setCredNewUsername(e.target.value)}
                          placeholder="Leave blank to keep current"
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          New Password
                        </label>
                        <input
                          type="password"
                          value={credNewPassword}
                          onChange={(e) => setCredNewPassword(e.target.value)}
                          placeholder="Min 6 characters"
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                        />
                      </div>
                    </div>

                    {credNewPassword && (
                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          Confirm New Password
                        </label>
                        <input
                          type="password"
                          value={credConfirmPassword}
                          onChange={(e) => setCredConfirmPassword(e.target.value)}
                          placeholder="Re-enter new password"
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={credLoading}
                      className="px-6 py-3 rounded font-mono text-xs font-bold text-[#0a0a0a] bg-gradient-to-r from-[#d4af37] to-[#aa7c11] hover:shadow-[0_0_20px_rgba(212, 175, 55,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-smooth flex items-center gap-2"
                    >
                      {credLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-[#0a0a0a] border-t-transparent rounded-full animate-spin" />
                          UPDATING...
                        </>
                      ) : (
                        <>
                          <KeyRound className="w-4 h-4" />
                          UPDATE_CREDENTIALS
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* TAB: EXPERIENCE TIMELINE */}
            {activeTab === "experience" && (
              <div className="space-y-8 max-w-5xl mx-auto">
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-3xl font-display font-black text-white uppercase">Timeline Management</h1>
                    <p className="text-white font-mono text-xs mt-1">// CRUD_TIMELINE_OPERATIONS</p>
                  </div>
                  {!editingExperience && (
                    <button
                      onClick={() =>
                        setEditingExperience({
                          role: "",
                          company: "",
                          duration: "",
                          description: "",
                          iconType: "cpu",
                          order: experiences.length,
                        })
                      }
                      className="px-4 py-2 text-xs font-mono rounded bg-gradient-to-r from-[#d4af37] to-[#aa7c11] text-[#0a0a0a] font-bold hover:shadow-[0_0_15px_rgba(212, 175, 55,0.2)] flex items-center gap-1.5 transition-all"
                    >
                      <Plus className="w-4 h-4" /> ADD_TIMELINE_ITEM
                    </button>
                  )}
                </div>

                {editingExperience ? (
                  /* Experience Form */
                  <form onSubmit={handleSaveExperience} className="glass-panel p-8 md:p-10 rounded-lg border border-white/5 space-y-6">
                    <h2 className="text-lg font-display font-bold text-white uppercase mb-4">
                      {editingExperience._id ? "Edit Timeline Item" : "Create New Timeline Item"}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          Role / Title
                        </label>
                        <input
                          type="text"
                          value={editingExperience.role || ""}
                          onChange={(e) => setEditingExperience({ ...editingExperience, role: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          Company / Institution
                        </label>
                        <input
                          type="text"
                          value={editingExperience.company || ""}
                          onChange={(e) => setEditingExperience({ ...editingExperience, company: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          Duration (e.g. 2022 - Present)
                        </label>
                        <input
                          type="text"
                          value={editingExperience.duration || ""}
                          onChange={(e) => setEditingExperience({ ...editingExperience, duration: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          Icon Style
                        </label>
                        <select
                          value={editingExperience.iconType || "cpu"}
                          onChange={(e) => setEditingExperience({ ...editingExperience, iconType: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white focus:outline-none transition-smooth"
                        >
                          <option value="cpu">CPU (Technology / AI / Dev)</option>
                          <option value="package">Package (Logistics / Warehouse)</option>
                          <option value="shopping-cart">Shopping Cart (Retail / Sales)</option>
                          <option value="hammer">Hammer (Labor / Build)</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                          Display Order
                        </label>
                        <input
                          type="number"
                          value={editingExperience.order ?? 0}
                          onChange={(e) => setEditingExperience({ ...editingExperience, order: Number(e.target.value) })}
                          className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono text-white uppercase tracking-widest">
                        Description / Accomplishments
                      </label>
                      <textarea
                        value={editingExperience.description || ""}
                        onChange={(e) => setEditingExperience({ ...editingExperience, description: e.target.value })}
                        rows={4}
                        className="w-full px-4 py-2.5 bg-[#0a0a0a] border border-white/5 focus:border-[#d4af37] rounded font-mono text-xs text-white placeholder-white/40 focus:outline-none transition-smooth resize-none"
                        required
                      />
                    </div>

                    <div className="flex items-center gap-2 py-2">
                      <input
                        type="checkbox"
                        id="exp-active"
                        checked={editingExperience.isActive !== false}
                        onChange={(e) => setEditingExperience({ ...editingExperience, isActive: e.target.checked })}
                        className="rounded bg-[#0a0a0a] border border-white/5 text-[#d4af37] focus:ring-0 focus:ring-offset-0 cursor-pointer"
                      />
                      <label htmlFor="exp-active" className="text-xs font-mono text-white cursor-pointer select-none">
                        Display Experience on Frontend
                      </label>
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-white/5">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded font-mono text-xs font-bold text-[#0a0a0a] bg-[#d4af37] hover:shadow-[0_0_15px_rgba(212, 175, 55,0.3)] transition-smooth"
                      >
                        SAVE_TIMELINE_ITEM
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingExperience(null)}
                        className="px-6 py-2.5 rounded border border-white/10 font-mono text-xs text-white hover:text-white hover:bg-white/3 transition-smooth"
                      >
                        CANCEL
                      </button>
                    </div>
                  </form>
                ) : (
                  /* Timeline Listing */
                  <div className="grid grid-cols-1 gap-6">
                     {experiences.map((exp) => (
                      <div key={exp._id} className={`glass-panel p-6 md:p-8 rounded-lg border flex gap-4 items-start ${exp.isActive === false ? 'border-dashed border-white/10' : 'border-white/5'}`}>
                        <div className={`p-2.5 rounded bg-white/3 border border-white/5 text-white flex-shrink-0 ${exp.isActive === false ? 'opacity-40' : ''}`}>
                          {exp.iconType === "package" && <Package className="w-5 h-5" />}
                          {exp.iconType === "shopping-cart" && <ShoppingCart className="w-5 h-5" />}
                          {exp.iconType === "hammer" && <Hammer className="w-5 h-5" />}
                          {exp.iconType === "cpu" && <Cpu className="w-5 h-5" />}
                        </div>
                        <div className="flex-grow overflow-hidden">
                          <div className={`flex justify-between items-start gap-2 ${exp.isActive === false ? 'opacity-40' : ''}`}>
                            <div>
                              <h3 className="text-white font-display font-bold text-base truncate">{exp.role}</h3>
                              <p className="text-white text-xs font-mono uppercase tracking-widest">{exp.company}</p>
                            </div>
                            <div className="text-right flex flex-col items-end">
                              <span className="text-xs font-mono text-[#d4af37]">{exp.duration}</span>
                              <span className="text-[9px] font-mono text-white mt-1">Order: {exp.order}</span>
                            </div>
                          </div>
                          
                          <p className={`text-white text-xs mt-3 leading-relaxed whitespace-pre-line ${exp.isActive === false ? 'opacity-40' : ''}`}>{exp.description}</p>

                          <div className="flex items-center gap-4 pt-3 mt-3 border-t border-white/5">
                            <button
                              onClick={() => handleToggleExperienceVisibility(exp)}
                              className={`text-xs font-mono flex items-center gap-1 transition-smooth ${exp.isActive === false ? 'text-white/40 hover:text-white' : 'text-white hover:text-[#d4af37]'}`}
                            >
                              {exp.isActive === false ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                              {exp.isActive === false ? "Hidden" : "Visible"}
                            </button>
                            <button
                              onClick={() => setEditingExperience(exp)}
                              className="text-xs font-mono text-[#d4af37] hover:text-white flex items-center gap-1 transition-smooth"
                            >
                              <Edit2 className="w-3.5 h-3.5" /> Edit
                            </button>
                            <button
                              onClick={() => handleDeleteExperience(exp._id)}
                              className="text-xs font-mono text-red-500 hover:text-red-400 flex items-center gap-1 transition-smooth"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                    {experiences.length === 0 && (
                      <p className="text-white font-mono text-xs py-8">No experience items currently loaded in the database.</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
