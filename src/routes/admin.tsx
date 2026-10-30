import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  authenticateAdmin,
  isAdminAuthenticated,
  logoutAdmin,
  getStoredGitHubToken,
  setStoredGitHubToken,
  clearStoredGitHubToken,
  testGitHubConnection,
  commitFileToGitHub,
  GITHUB_REPO_CONFIG,
} from "@/lib/github-sync";
import {
  initialCompanySettings,
  initialLiveProductionProjects,
  initialPortfolioProjects,
  type CompanySettings,
  type LiveDeploymentItem,
  type VisualProjectItem,
} from "@/lib/site-content";
import { buttonClass } from "@/components/site/Button";
import {
  ShieldCheck,
  Lock,
  Sparkles,
  Save,
  Globe,
  ExternalLink,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  LogOut,
  FolderPlus,
  Phone,
  Mail,
  Instagram,
  Facebook,
  MessageSquare,
  Building2,
  Sliders,
  Key,
  Copy,
  Check,
  Eye,
  Code,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "DevAura CMS - Content Management Dashboard | لوحة التحكم" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboard,
});

export function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);

  // Content state
  const [companySettings, setCompanySettings] = useState<CompanySettings>(initialCompanySettings);
  const [liveProjects, setLiveProjects] = useState<LiveDeploymentItem[]>(initialLiveProductionProjects);
  const [visualProjects, setVisualProjects] = useState<VisualProjectItem[]>(initialPortfolioProjects);

  // Active Tab
  const [activeTab, setActiveTab] = useState<"live-projects" | "visual-projects" | "company" | "stats" | "github">("live-projects");

  // GitHub token state
  const [githubToken, setGithubToken] = useState("");
  const [tokenStatus, setTokenStatus] = useState<"idle" | "testing" | "valid" | "invalid">("idle");
  const [tokenErrorMsg, setTokenErrorMsg] = useState("");

  // Commit / Publish state
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState<string | null>(null);
  const [publishError, setPublishError] = useState<string | null>(null);

  // New Live Project Modal / Form
  const [editingLiveProject, setEditingLiveProject] = useState<LiveDeploymentItem | null>(null);
  const [isLiveModalOpen, setIsLiveModalOpen] = useState(false);

  // Check auth and token on mount
  useEffect(() => {
    setIsAuthenticated(isAdminAuthenticated());
    const storedToken = getStoredGitHubToken();
    if (storedToken) {
      setGithubToken(storedToken);
      setTokenStatus("valid");
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (authenticateAdmin(pinInput)) {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setIsAuthenticated(false);
  };

  const handleTestToken = async () => {
    if (!githubToken.trim()) return;
    setTokenStatus("testing");
    setTokenErrorMsg("");
    const res = await testGitHubConnection(githubToken);
    if (res.success) {
      setStoredGitHubToken(githubToken);
      setTokenStatus("valid");
    } else {
      setTokenStatus("invalid");
      setTokenErrorMsg(res.error || "Invalid token or repo permissions");
    }
  };

  const handleSaveToken = () => {
    setStoredGitHubToken(githubToken);
    setTokenStatus("valid");
  };

  const handleClearToken = () => {
    clearStoredGitHubToken();
    setGithubToken("");
    setTokenStatus("idle");
  };

  // Generate file content code
  const generateUpdatedFileContent = (): string => {
    return `// Site Content & Data Store for DevAura Tech
// Updated via DevAura CMS Dashboard on ${new Date().toISOString()}

export interface VisualProjectItem {
  id: string;
  title: {
    en: string;
    ar: string;
  };
  subtitle: {
    en: string;
    ar: string;
  };
  category: "all" | "ai" | "web" | "systems";
  categoryLabel: {
    en: string;
    ar: string;
  };
  image: string;
  tags: string[];
  description: {
    en: string;
    ar: string;
  };
}

export interface LiveDeploymentItem {
  id: string;
  title: {
    en: string;
    ar: string;
  };
  clientType: {
    en: string;
    ar: string;
  };
  category: "erp" | "portal" | "ai" | "commerce";
  categoryLabel: {
    en: string;
    ar: string;
  };
  market: {
    en: string;
    ar: string;
    flag: string;
  };
  url: string;
  displayUrl: string;
  image: string;
  description: {
    en: string;
    ar: string;
  };
  features: {
    en: string[];
    ar: string[];
  };
  tags: string[];
  gradient: string;
  accentColor: string;
}

export interface CompanySettings {
  phone: string;
  whatsappNumber: string;
  whatsappMessage: string;
  email: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  locations: {
    ar: string;
    en: string;
  };
  stats: {
    projectsShipped: string;
    clientSatisfaction: string;
    supportResponseTime: string;
  };
  tickerText: {
    ar: string;
    en: string;
  };
}

export const initialCompanySettings: CompanySettings = ${JSON.stringify(companySettings, null, 2)};

export const initialPortfolioProjects: VisualProjectItem[] = ${JSON.stringify(visualProjects, null, 2)};

export const initialLiveProductionProjects: LiveDeploymentItem[] = ${JSON.stringify(liveProjects, null, 2)};
`;
  };

  // Trigger Publish to GitHub
  const handlePublishToGitHub = async () => {
    setIsPublishing(true);
    setPublishSuccess(null);
    setPublishError(null);

    const contentCode = generateUpdatedFileContent();
    const commitMsg = `feat(cms): update site content via admin dashboard [${new Date().toLocaleDateString()}]`;

    const result = await commitFileToGitHub(contentCode, commitMsg);
    setIsPublishing(false);

    if (result.success) {
      setPublishSuccess(
        `تم نشر التعديلات بنجاح إلى GitHub! (Commit: ${result.commitSha}). جاري قيام Vercel بالتحديث التلقائي للموقع خلال 30-45 ثانية.`
      );
    } else {
      setPublishError(result.error || "Failed to commit changes to GitHub");
    }
  };

  // Copy code manually
  const [copied, setCopied] = useState(false);
  const handleCopyCode = () => {
    const code = generateUpdatedFileContent();
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Live project management
  const handleSaveLiveProject = (item: LiveDeploymentItem) => {
    if (editingLiveProject) {
      setLiveProjects((prev) => prev.map((p) => (p.id === item.id ? item : p)));
    } else {
      setLiveProjects((prev) => [item, ...prev]);
    }
    setIsLiveModalOpen(false);
    setEditingLiveProject(null);
  };

  const handleDeleteLiveProject = (id: string) => {
    if (window.confirm("هل أنت متأكد من حذف هذا المشروع من القائمة؟")) {
      setLiveProjects((prev) => prev.filter((p) => p.id !== id));
    }
  };

  // 1. LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="w-full max-w-md rounded-3xl border border-border bg-surface p-8 shadow-2xl backdrop-blur-xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <Lock className="h-7 w-7" />
          </div>

          <div className="mt-6 text-center">
            <h1 className="text-2xl font-bold text-foreground">لوحة تحكم محتوى ديف أورا</h1>
            <p className="mt-2 text-xs text-muted-foreground">
              DevAura Tech - CMS & Content Management
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">
                أدخل رمز الأمان (Security PIN)
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••••"
                className={`w-full rounded-xl border px-4 py-3 text-center text-lg tracking-widest outline-none transition ${pinError
                    ? "border-destructive bg-destructive/10 text-destructive"
                    : "border-input bg-surface-2/70 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                  }`}
                autoFocus
              />
              {pinError && (
                <p className="mt-1.5 text-center text-xs font-medium text-destructive">
                  رمز الأمان غير صحيح، حاول مرة أخرى.
                </p>
              )}
            </div>

            <button
              type="submit"
              className={buttonClass("primary", "w-full justify-center py-3 text-sm font-bold shadow-lg shadow-primary/20")}
            >
              <span>تسجيل الدخول إلى لوحة التحكم</span>
            </button>
          </form>

          <div className="mt-6 border-t border-border/70 pt-4 text-center">
            <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">
              ← العودة إلى الموقع الرئيسي
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. AUTHENTICATED DASHBOARD
  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-50 border-b border-border/80 bg-surface/90 backdrop-blur-xl px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/20 text-primary">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-bold text-foreground">لوحة تحكم ديف أورا (CMS)</h1>
              <p className="text-[11px] text-muted-foreground">
                إدارة المشاريع الحية، سابقة الأعمال، وبيانات التواصل
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Direct GitHub Publish Button */}
            <button
              type="button"
              disabled={isPublishing}
              onClick={handlePublishToGitHub}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-50"
            >
              {isPublishing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>{isPublishing ? "جاري النشر على GitHub..." : "حفظ ونشر التعديلات"}</span>
            </button>

            {/* Quick Link to Portfolio */}
            <Link
              to="/portfolio"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-2 px-3 py-2 text-xs font-semibold text-foreground hover:bg-surface"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>معاينة الصفحة الحية</span>
            </Link>

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
              title="تسجيل الخروج"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Publish Status Alerts */}
        {publishSuccess && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-400">
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="flex-1 text-xs">
              <span className="font-bold">{publishSuccess}</span>
            </div>
            <button onClick={() => setPublishSuccess(null)} className="text-xs underline">
              إغلاق
            </button>
          </div>
        )}

        {publishError && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-destructive">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="flex-1 text-xs">
              <span className="font-bold">{publishError}</span>
              {!githubToken && (
                <p className="mt-1 text-muted-foreground">
                  تأكد من إدخال رمز GitHub Token في تبويب <strong>"إعدادات ربط GitHub"</strong> بالأسفل.
                </p>
              )}
            </div>
            <button onClick={() => setPublishError(null)} className="text-xs underline">
              إغلاق
            </button>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-border/80 pb-3">
          <button
            onClick={() => setActiveTab("live-projects")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${activeTab === "live-projects"
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                : "bg-surface-2 text-muted-foreground hover:text-foreground"
              }`}
          >
            المشاريع والروابط الحية ({liveProjects.length})
          </button>

          <button
            onClick={() => setActiveTab("visual-projects")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${activeTab === "visual-projects"
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                : "bg-surface-2 text-muted-foreground hover:text-foreground"
              }`}
          >
            سابقة الأعمال المصورة ({visualProjects.length})
          </button>

          <button
            onClick={() => setActiveTab("company")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${activeTab === "company"
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                : "bg-surface-2 text-muted-foreground hover:text-foreground"
              }`}
          >
            بيانات الشركة والتواصل
          </button>

          <button
            onClick={() => setActiveTab("stats")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${activeTab === "stats"
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                : "bg-surface-2 text-muted-foreground hover:text-foreground"
              }`}
          >
            الإحصائيات والشريط المتحرك
          </button>

          <button
            onClick={() => setActiveTab("github")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${activeTab === "github"
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                : "bg-surface-2 text-muted-foreground hover:text-foreground"
              }`}
          >
            🔑 إعدادات ربط GitHub
          </button>
        </div>

        {/* TAB 1: LIVE PROJECTS */}
        {activeTab === "live-projects" && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface p-4">
              <div>
                <h2 className="text-base font-bold text-foreground">المشاريع الحية المباشرة (Live Links)</h2>
                <p className="text-xs text-muted-foreground">
                  الروابط التي تظهر في قسم الـ Live Production في صفحة `/portfolio`
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditingLiveProject(null);
                  setIsLiveModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary/15 border border-primary/30 px-3.5 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Plus className="h-4 w-4" />
                <span>إضافة مشروع حي جديد</span>
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {liveProjects.map((item, idx) => (
                <div
                  key={item.id}
                  className="relative flex flex-col justify-between rounded-2xl border border-border/80 bg-surface p-5 shadow-sm hover:border-primary/40 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2.5">
                      <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                        {item.categoryLabel.ar}
                      </span>
                      <span className="text-xs">
                        {item.market.flag} {item.market.ar}
                      </span>
                    </div>

                    <h3 className="mt-3 text-sm font-bold text-foreground">{item.title.ar}</h3>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{item.description.ar}</p>

                    <div className="mt-3 flex items-center gap-1 font-mono text-[11px] text-accent truncate">
                      <ExternalLink className="h-3 w-3 shrink-0" />
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:underline truncate">
                        {item.displayUrl}
                      </a>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-end gap-2 border-t border-border/60 pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingLiveProject(item);
                        setIsLiveModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-2 px-2.5 py-1 text-xs font-semibold text-foreground hover:bg-surface"
                    >
                      <Edit3 className="h-3 w-3" />
                      <span>تعديل</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteLiveProject(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-destructive/30 bg-destructive/10 px-2.5 py-1 text-xs font-semibold text-destructive hover:bg-destructive/20"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>حذف</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: VISUAL PROJECTS */}
        {activeTab === "visual-projects" && (
          <div className="mt-6 space-y-6">
            <div className="rounded-2xl border border-border/80 bg-surface p-4">
              <h2 className="text-base font-bold text-foreground">مشاريع السلايدر والموك آب (Visual Showcase)</h2>
              <p className="text-xs text-muted-foreground">
                المشاريع التي تظهر في السلايدر التفاعلي بالصفحة الرئيسية وصفحة سابقة الأعمال
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visualProjects.map((p) => (
                <div key={p.id} className="rounded-2xl border border-border/80 bg-surface p-5 shadow-sm">
                  <div className="aspect-video w-full overflow-hidden rounded-xl bg-surface-2 mb-3">
                    <img src={p.image} alt={p.title.ar} className="h-full w-full object-cover" />
                  </div>
                  <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-accent">
                    {p.categoryLabel.ar}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-foreground">{p.title.ar}</h3>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{p.description.ar}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {p.tags.slice(0, 3).map((t) => (
                      <span key={t} className="rounded bg-surface-2 px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: COMPANY SETTINGS */}
        {activeTab === "company" && (
          <div className="mt-6 space-y-6">
            <div className="rounded-2xl border border-border/80 bg-surface p-6 shadow-sm">
              <h2 className="text-base font-bold text-foreground mb-4">بيانات التواصل والسوشيال ميديا</h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    رقم الهاتف للاتصال المباشر
                  </label>
                  <input
                    type="text"
                    value={companySettings.phone}
                    onChange={(e) => setCompanySettings({ ...companySettings, phone: e.target.value })}
                    className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    رقم الواتساب (بدون علامة +)
                  </label>
                  <input
                    type="text"
                    value={companySettings.whatsappNumber}
                    onChange={(e) => setCompanySettings({ ...companySettings, whatsappNumber: e.target.value })}
                    className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    البريد الإلكتروني الرسمي
                  </label>
                  <input
                    type="email"
                    value={companySettings.email}
                    onChange={(e) => setCompanySettings({ ...companySettings, email: e.target.value })}
                    className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    رابط صفحة الإنستغرام
                  </label>
                  <input
                    type="text"
                    value={companySettings.instagramUrl}
                    onChange={(e) => setCompanySettings({ ...companySettings, instagramUrl: e.target.value })}
                    className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    رابط صفحة الفيس بوك
                  </label>
                  <input
                    type="text"
                    value={companySettings.facebookUrl}
                    onChange={(e) => setCompanySettings({ ...companySettings, facebookUrl: e.target.value })}
                    className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    رابط صفحة تيك توك (TikTok)
                  </label>
                  <input
                    type="text"
                    value={companySettings.tiktokUrl || ""}
                    onChange={(e) => setCompanySettings({ ...companySettings, tiktokUrl: e.target.value })}
                    className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    مقر الشركة والمناطق (بالعربي)
                  </label>
                  <input
                    type="text"
                    value={companySettings.locations.ar}
                    onChange={(e) =>
                      setCompanySettings({
                        ...companySettings,
                        locations: { ...companySettings.locations, ar: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: STATS & TICKER */}
        {activeTab === "stats" && (
          <div className="mt-6 space-y-6">
            <div className="rounded-2xl border border-border/80 bg-surface p-6 shadow-sm">
              <h2 className="text-base font-bold text-foreground mb-4">أرقام الإحصائيات والشريط الإخباري</h2>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    عدد المشاريع المسلمة
                  </label>
                  <input
                    type="text"
                    value={companySettings.stats.projectsShipped}
                    onChange={(e) =>
                      setCompanySettings({
                        ...companySettings,
                        stats: { ...companySettings.stats, projectsShipped: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    نسبة رضا العملاء
                  </label>
                  <input
                    type="text"
                    value={companySettings.stats.clientSatisfaction}
                    onChange={(e) =>
                      setCompanySettings({
                        ...companySettings,
                        stats: { ...companySettings.stats, clientSatisfaction: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    زمن الاستجابة للدعم الفني
                  </label>
                  <input
                    type="text"
                    value={companySettings.stats.supportResponseTime}
                    onChange={(e) =>
                      setCompanySettings({
                        ...companySettings,
                        stats: { ...companySettings.stats, supportResponseTime: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="mt-6 border-t border-border/60 pt-4">
                <label className="block text-xs font-semibold text-foreground mb-1">
                  نص الشريط المتحرك في أعلى الموقع (Ticker بالعربي)
                </label>
                <input
                  type="text"
                  value={companySettings.tickerText.ar}
                  onChange={(e) =>
                    setCompanySettings({
                      ...companySettings,
                      tickerText: { ...companySettings.tickerText, ar: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: GITHUB SETTINGS */}
        {activeTab === "github" && (
          <div className="mt-6 space-y-6">
            <div className="rounded-2xl border border-border/80 bg-surface p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Key className="h-5 w-5 text-primary" />
                <h2 className="text-base font-bold text-foreground">ربط الـ Dashboard بمستودع GitHub</h2>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                المستودع المستهدف: <strong>{GITHUB_REPO_CONFIG.owner}/{GITHUB_REPO_CONFIG.repo}</strong> على فرع <strong>{GITHUB_REPO_CONFIG.branch}</strong>
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">
                    GitHub Personal Access Token (PAT)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      value={githubToken}
                      onChange={(e) => setGithubToken(e.target.value)}
                      placeholder="github_pat_..."
                      className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs font-mono text-foreground outline-none focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={handleTestToken}
                      disabled={tokenStatus === "testing" || !githubToken}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-primary/15 border border-primary/30 px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-all shrink-0 disabled:opacity-50"
                    >
                      {tokenStatus === "testing" ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <RefreshCw className="h-3.5 w-3.5" />
                      )}
                      <span>فحص الاتصال</span>
                    </button>
                  </div>

                  {tokenStatus === "valid" && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>تم التحقق من الـ Token والاتصال بـ GitHub بنجاح! التعديلات ستنشر مباشرة إلى Vercel.</span>
                    </p>
                  )}

                  {tokenStatus === "invalid" && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-destructive">
                      <AlertCircle className="h-4 w-4" />
                      <span>{tokenErrorMsg || "فشل الاتصال، يرجى التأكد من صحة الـ Token وصلاحية Contents: Write."}</span>
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-border/70 bg-surface-2/60 p-4 text-xs text-muted-foreground space-y-2">
                  <h4 className="font-bold text-foreground">كيف تحصل على Token خاص بك في دقيقة واحدة؟</h4>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>
                      افتح صفحة التوكنز في GitHub:{" "}
                      <a
                        href="https://github.com/settings/tokens?type=beta"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary underline"
                      >
                        github.com/settings/tokens (Fine-grained tokens)
                      </a>
                    </li>
                    <li>اختر مستودع <strong>your-creative-spark</strong>.</li>
                    <li>في قسم <strong>Repository permissions</strong>، اجعل صلاحية <strong>Contents</strong> هي <strong>Read and write</strong>.</li>
                    <li>انسخ الـ Token وضعه في الحقل أعلاه واضغط "فحص الاتصال".</li>
                  </ol>
                </div>

                {/* Alternative manual copy */}
                <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    خيار بديل: نسخ كود البيانات يدوياً دون الحاجة لـ Token
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-surface-2"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? "تم النسخ!" : "نسخ كود site-content.ts"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* LIVE PROJECT ADD / EDIT MODAL */}
      {isLiveModalOpen && (
        <LiveProjectModal
          project={editingLiveProject}
          onClose={() => {
            setIsLiveModalOpen(false);
            setEditingLiveProject(null);
          }}
          onSave={handleSaveLiveProject}
        />
      )}
    </div>
  );
}

// Modal component for adding/editing a live project
function LiveProjectModal({
  project,
  onClose,
  onSave,
}: {
  project: LiveDeploymentItem | null;
  onClose: () => void;
  onSave: (item: LiveDeploymentItem) => void;
}) {
  const [formData, setFormData] = useState<LiveDeploymentItem>(
    project || {
      id: "project-" + Date.now(),
      title: { ar: "", en: "" },
      clientType: { ar: "", en: "" },
      category: "portal",
      categoryLabel: { ar: "بوابات مؤسسية", en: "Corporate Portal" },
      market: { ar: "جمهورية مصر العربية", en: "Egypt", flag: "🇪🇬" },
      url: "https://",
      displayUrl: "",
      image: "/projects-files/redsea-contracting.webp",
      description: { ar: "", en: "" },
      features: { ar: ["نظام سريع ومتجاوب", "دعم كامل للأجهزة"], en: ["Fast & Responsive", "Mobile Optimized"] },
      tags: ["React", "Corporate Portal", "Live Production"],
      gradient: "from-blue-600/20 via-cyan-500/10 to-transparent",
      accentColor: "text-cyan-400",
    }
  );

  const [tagInput, setTagInput] = useState(formData.tags.join(", "));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedTags = tagInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    let displayUrl = formData.displayUrl;
    if (!displayUrl && formData.url) {
      displayUrl = formData.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    }

    onSave({
      ...formData,
      displayUrl,
      tags: updatedTags.length ? updatedTags : ["Live Production"],
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-[fade-up_0.2s_ease-out]"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        <h3 className="text-lg font-bold text-foreground">
          {project ? "تعديل بيانات المشروع الحي" : "إضافة مشروع حي جديد"}
        </h3>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                اسم المشروع (بالعربي) *
              </label>
              <input
                required
                type="text"
                value={formData.title.ar}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: { ...formData.title, ar: e.target.value },
                  })
                }
                placeholder="مثال: شركة البحر الأحمر للمقاولات"
                className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                اسم المشروع (بالإنجليزية)
              </label>
              <input
                type="text"
                value={formData.title.en}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: { ...formData.title, en: e.target.value },
                  })
                }
                placeholder="Red Sea Contracting"
                className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                الرابط المباشر للـ Live Demo *
              </label>
              <input
                required
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                placeholder="https://example.com"
                className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs font-mono text-foreground outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                نوع العميل أو النشاط (بالعربي)
              </label>
              <input
                type="text"
                value={formData.clientType.ar}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    clientType: { ...formData.clientType, ar: e.target.value },
                  })
                }
                placeholder="شركة مقاولات وبنية تحتية"
                className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                التصنيف
              </label>
              <select
                value={formData.category}
                onChange={(e) => {
                  const val = e.target.value as "erp" | "portal" | "ai" | "commerce";
                  const labels: Record<string, { ar: string; en: string }> = {
                    erp: { ar: "أنظمة أعمال و ERP", en: "Custom Business ERP" },
                    portal: { ar: "بوابات ومواقع شركات", en: "Corporate Web Portal" },
                    ai: { ar: "ذكاء اصطناعي وأمان وأدوات", en: "AI & Security Tools" },
                    commerce: { ar: "تجارة ومعارض رقمية", en: "Commerce & Catalogs" },
                  };
                  setFormData({
                    ...formData,
                    category: val,
                    categoryLabel: labels[val] || { ar: "بوابات ومواقع شركات", en: "Corporate Web Portal" },
                  });
                }}
                className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
              >
                <option value="erp">أنظمة أعمال و ERP</option>
                <option value="portal">بوابات ومواقع شركات</option>
                <option value="ai">ذكاء اصطناعي وأمان وأدوات</option>
                <option value="commerce">تجارة ومعارض رقمية</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                علم السوق أو الدولة
              </label>
              <input
                type="text"
                value={formData.market.flag}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    market: { ...formData.market, flag: e.target.value },
                  })
                }
                placeholder="🇪🇬 أو 🇦🇪 أو 🇸🇦"
                className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              وصف المشروع (بالعربي) *
            </label>
            <textarea
              required
              rows={3}
              value={formData.description.ar}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: { ...formData.description, ar: e.target.value },
                })
              }
              placeholder="اكتب نبذة عن المشكلة التي حلها النظام ومزاياه..."
              className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs text-foreground outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              التقنيات المستخدمة (مفصولة بفواصل)
            </label>
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="React, Next.js, Node.js, Custom ERP"
              className="w-full rounded-xl border border-input bg-surface-2 px-3.5 py-2.5 text-xs font-mono text-foreground outline-none focus:border-primary"
            />
          </div>

          <div className="mt-6 flex items-center justify-end gap-2 border-t border-border/70 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground hover:bg-surface-2"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className={buttonClass("primary", "px-5 py-2 text-xs font-bold")}
            >
              حفظ المشروع
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
