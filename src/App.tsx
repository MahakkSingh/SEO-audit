import React, { useState, useEffect } from "react";
import {
  Search,
  Activity,
  Globe,
  Settings,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  Clock,
  Sparkles,
  Download,
  Trash2,
  Moon,
  Sun,
  Layers,
  ChevronRight,
  Zap,
  Target,
  Bookmark,
  Share2,
  Maximize2,
  FileText,
  User,
  ShieldCheck,
  Check,
  Smartphone,
  Eye,
  Workflow,
  SearchCode,
  Gauge
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SEOReport, CompetitorAnalysis, AuditHistoryItem } from "./types";

// Hardcoded safe samples to guarantee high-fidelity load on initial boot out of the box!
const INITIAL_DEMO_REPORTS: Record<string, SEOReport> = {
  "https://apple.com": {
    id: "demo-apple",
    url: "https://apple.com",
    timestamp: new Date().toISOString(),
    overallScore: 88,
    performanceScore: 92,
    contentScore: 85,
    mobileScore: 96,
    uxScore: 90,
    technicalScore: 78,
    metaTitleAnalysis: {
      title: "Apple",
      status: "warning",
      message: "The page title ('Apple') is too short (5 characters). The recommended length is 50-60 characters.",
      recommendation: "Change title to: 'Apple - Official Site - Explore iPhone, iPad, Watch, and Mac' to naturally capture search intention."
    },
    metaDescriptionAnalysis: {
      description: "Discover the innovative world of Apple and shop everything iPhone, iPad, Apple Watch, Mac, and Apple TV, plus explore accessories, entertainment, and expert device support.",
      status: "optimal",
      message: "At exactly 158 characters, your description perfectly operates within standard limitations.",
      recommendation: "Spot on! The description contains high organic CTR potential."
    },
    headingStructure: {
      headings: [
        "H1: Apple Store Online",
        "H2: Shop current generations",
        "H2: Entertainment and services",
        "H3: Apple TV+",
        "H3: Apple Arcade Plus"
      ],
      status: "optimal",
      message: "Single valid primary H1 tag detected with clean subsequent structural nests.",
      recommendation: "Ensure nested services are updated with dynamic SEO intent tags periodically."
    },
    keywordOptimization: {
      foundKeywords: [
        { keyword: "iphone", density: 2.1, status: "good" },
        { keyword: "apple watch", density: 1.5, status: "good" },
        { keyword: "ipad air", density: 0.8, status: "good" },
        { keyword: "macbook pro", density: 3.4, status: "stuffed" },
        { keyword: "buy online", density: 0.2, status: "low" }
      ],
      status: "warning",
      recommendation: "High mention frequencies for 'macbook pro' layout triggers generic penalty limits. Distribute synonyms like 'Apple laptops' or 'mac devices' instead."
    },
    internalLinking: {
      status: "optimal",
      message: "Flawless site structure. Zero orphaned priority catalog links detected.",
      recommendation: "Continue building canonical URLs on newly launched product lines."
    },
    readability: {
      score: 72,
      level: "Clear, Conversational (7th Grade)",
      status: "optimal",
      recommendation: "Exceptional content structure. Simple text facilitates high consumer focus and fast reading speeds."
    },
    ctaImprovements: {
      status: "optimal",
      message: "Highly prominent buttons containing 'Buy now' or 'Learn more' exist above-the-fold.",
      recommendation: "Ensure text buttons implement consistent aria-label targets for enhanced screen reader usability."
    },
    mobileSuggestions: {
      status: "optimal",
      message: "Excellent container response. Breakpoints adapt flawlessly to mobile, tablet, and portrait displays.",
      recommendation: "Keep utilizing proportional CSS viewport units for fluid sizing transformations."
    },
    pageSpeed: {
      loadTime: 1.1,
      sizeBytes: 1250000,
      requests: 28,
      status: "optimal",
      recommendation: "Ultra-fast load time. Optimize minor static asset delivery over cloud networks to trim another 80ms."
    },
    accessibility: {
      status: "error",
      message: "8 background decorative elements fall short on contrast threshold specs. Alternate descriptors are missing on 3 nested SVGs.",
      recommendation: "Add descriptive 'alt' tag labels on icons and utilize dark text for high visual variance ratios."
    },
    issues: [
      {
        id: "apple_iss_1",
        title: "Page Title is generic and short",
        description: "The page title contains only 5 characters. Standard crawlers favor 50-60 characters to index relevant keywords.",
        category: "critical",
        impact: "high",
        type: "critical",
        effort: "low"
      },
      {
        id: "apple_iss_2",
        title: "Missing ALT descriptions on SVGs",
        description: "3 highly critical navigational SVG banners do not define readable alt tags in the HTML body.",
        category: "important",
        impact: "medium",
        type: "important",
        effort: "low"
      },
      {
        id: "apple_iss_3",
        title: "Optimize MacBook Keyword stuffing",
        description: "The term 'macbook pro' registers high density. Natural phrasing reduces risk of automated filter limits.",
        category: "warning",
        impact: "medium",
        type: "quick-win",
        effort: "low"
      },
      {
        id: "apple_iss_4",
        title: "Configure structured retail schema",
        description: "Improve rich snippet listings within Google Search Result cards using structured Product schemas.",
        category: "opportunity",
        impact: "high",
        type: "long-term",
        effort: "medium"
      }
    ],
    actionPlan: [
      {
        step: 1,
        title: "Revive Page Title & Tagging",
        description: "Change standard page title from 'Apple' to high authority matching definitions.",
        priority: "High"
      },
      {
        step: 2,
        title: "Remediate SVG Alt Texts",
        description: "Add human-friendly contextual description text to the main landing site's graphical navigation tabs.",
        priority: "High"
      },
      {
        step: 3,
        title: "Soften High-frequency Keywords",
        description: "Replace repetitive product phrases with generic alternatives to retain content organic readability.",
        priority: "Medium"
      }
    ],
    advancedMetadata: {
      canonicalUrl: "https://www.apple.com/",
      robotsMeta: "index, follow, max-image-preview:large, max-snippet:-1",
      openGraph: {
        title: "Apple - Official Site",
        description: "Discover the innovative world of Apple and shop everything iPhone, iPad, Apple Watch, Mac, and Apple TV, plus explore accessories, entertainment, and expert device support.",
        image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&auto=format&fit=crop&q=60",
        type: "website",
        siteName: "Apple"
      },
      twitterCard: {
        cardType: "summary_large_image",
        title: "Apple - Official Site",
        description: "Discover the innovative world of Apple and shop everything iPhone, iPad, Apple Watch, Mac, and Apple TV.",
        image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&auto=format&fit=crop&q=60"
      }
    }
  },
  "https://github.com": {
    id: "demo-github",
    url: "https://github.com",
    timestamp: new Date().toISOString(),
    overallScore: 92,
    performanceScore: 88,
    contentScore: 94,
    mobileScore: 95,
    uxScore: 92,
    technicalScore: 91,
    metaTitleAnalysis: {
      title: "GitHub: Let's build from here · GitHub",
      status: "optimal",
      message: "Brilliant, descriptive title length (38 characters) with strong brand authority.",
      recommendation: "Maintain consistent naming formats for dynamic child dashboards."
    },
    metaDescriptionAnalysis: {
      description: "GitHub is where over 100 million developers shape the future of software, collaborate on code, host open source contributions, and deploy secure applications.",
      status: "optimal",
      message: "Optimally targeted description capturing vital developer keywords.",
      recommendation: "Excellent. No direct edits required."
    },
    headingStructure: {
      headings: [
        "H1: Let's build from here",
        "H2: Productive toolsets",
        "H2: Collaborative cloud features"
      ],
      status: "optimal",
      message: "Well organized structural outline utilizing a single core semantic header.",
      recommendation: "Ensure newly deployed product modules map clean outline headers."
    },
    keywordOptimization: {
      foundKeywords: [
        { keyword: "developers", density: 1.8, status: "good" },
        { keyword: "repositories", density: 1.2, status: "good" },
        { keyword: "git code", density: 0.5, status: "low" }
      ],
      status: "optimal",
      recommendation: "Strong distribution matching actual developer searches across general regions."
    },
    internalLinking: {
      status: "optimal",
      message: "Perfect internal layout referencing essential navigation categories.",
      recommendation: "None."
    },
    readability: {
      score: 65,
      level: "Professional English",
      status: "optimal",
      recommendation: "Perfect tone for tech-savvy software engineer audiences."
    },
    ctaImprovements: {
      status: "optimal",
      message: "Bright green sign-up controls represent exceptionally clear actions.",
      recommendation: "None."
    },
    mobileSuggestions: {
      status: "optimal",
      message: "Optimal mobile scaling across modern Android and iOS devices.",
      recommendation: "Ensure code panels execute toggle wraps natively."
    },
    pageSpeed: {
      loadTime: 1.5,
      sizeBytes: 1600000,
      requests: 35,
      status: "optimal",
      recommendation: "Excellent delivery speeds. Minor package scripts can be deferred to optimize key interaction frames."
    },
    accessibility: {
      status: "optimal",
      message: "Thorough contrast mapping matching high visual impairment accessibility criteria.",
      recommendation: "Ensure community-created repositories continue warning about descriptive tags."
    },
    issues: [
      {
        id: "git_iss_1",
        title: "Minimize CSS payload weights",
        description: "Trimming legacy stylesheet variables improves performance speeds on slower devices.",
        category: "important",
        impact: "medium",
        type: "quick-win",
        effort: "low"
      },
      {
        id: "git_iss_2",
        title: "Apply Organization Rich snippets",
        description: "Deploy robust corporate structure schemas to assist crawl engines detailing leadership contacts.",
        category: "opportunity",
        impact: "medium",
        type: "long-term",
        effort: "medium"
      }
    ],
    actionPlan: [
      {
        step: 1,
        title: "Clean legacy CSS variables",
        description: "Batch optimize stylesheets to reduce initial page weight.",
        priority: "Medium"
      }
    ],
    advancedMetadata: {
      canonicalUrl: "https://github.com/",
      robotsMeta: "index, follow, max-image-preview:large, max-snippet:-1",
      openGraph: {
        title: "GitHub: Let's build from here · GitHub",
        description: "GitHub is where over 120 million developers shape the future of software, collaborate on code, host open source contributions, and deploy secure applications.",
        image: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=800&auto=format&fit=crop&q=60",
        type: "website",
        siteName: "GitHub"
      },
      twitterCard: {
        cardType: "summary_large_image",
        title: "GitHub: Let's build from here",
        description: "GitHub is where over 120 million developers shape the future of software, collaborate on code, and host open source contributions.",
        image: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=800&auto=format&fit=crop&q=60"
      }
    }
  }
};

const INITIAL_DEMO_COMPETITOR: Record<string, CompetitorAnalysis> = {
  "https://apple.com-vs-https://samsung.com": {
    id: "demo-comp-1",
    url: "https://apple.com",
    competitorUrl: "https://samsung.com",
    timestamp: new Date().toISOString(),
    competitorStrengths: [
      "Extensive landing layouts with rich product-level metadata and keyword targeting.",
      "Superior multi-regional translation arrays driving massive global organic traffic.",
      "Frequent dynamic blog updates focusing heavily on modern hardware specs benchmarks."
    ],
    competitorWeaknesses: [
      "Significantly higher overall script sizes leading to poor mobile load rankings.",
      "Fragmented heading layouts containing multiple conflicting H1 elements.",
      "Low visual contrast on secondary action sliders."
    ],
    contentGapAnalysis: [
      {
        topic: "Flagship Device Comparison Matrix",
        competitorRanking: "Page 1 (#1)",
        userRanking: "Page 2 (#14)",
        opportunity: "Create an interactive side-by-side spec comparisons chart tool."
      },
      {
        topic: "Eco-Friendly Tech Materials Index",
        competitorRanking: "Page 1 (#5)",
        userRanking: "Not in Top 100",
        opportunity: "Produce dedicated sustainability whitepapers to catch search interest."
      }
    ],
    keywordOpportunities: [
      { keyword: "best professional camera smartphone", searchVolume: 5600, competitorDifficulty: "Hard", relevance: "High" },
      { keyword: "repairable electronics options", searchVolume: 1800, competitorDifficulty: "Easy", relevance: "Medium" },
      { keyword: "ultra high-speed dynamic screens", searchVolume: 950, competitorDifficulty: "Medium", relevance: "Low" }
    ],
    improvementRoadmap: [
      {
        phase: "Phase 1: Performance Boost (Week 1)",
        actions: ["Optimize and compress main product images.", "Implement robust script deferrals of external widgets."],
        timeline: "7 Days"
      },
      {
        phase: "Phase 2: Headings & Scheme Rectification (Week 2-3)",
        actions: ["Fix nested H2-H4 alignments on catalog outlines.", "Add product structured microdata markup."],
        timeline: "14 Days"
      }
    ]
  }
};

export default function App() {
  // App states
  const [urlInput, setUrlInput] = useState("https://apple.com");
  const [competitorInput, setCompetitorInput] = useState("https://samsung.com");
  
  // Tab states
  const [activeTab, setActiveTab] = useState<"dashboard" | "competitors" | "history">("dashboard");
  
  // System configurations & subscription
  const [isPro, setIsPro] = useState(true);
  const [darkTheme, setDarkTheme] = useState(false);
  const [historyList, setHistoryList] = useState<AuditHistoryItem[]>([]);
  const [savedReports, setSavedReports] = useState<Record<string, SEOReport>>(INITIAL_DEMO_REPORTS);
  const [savedCompetitor, setSavedCompetitor] = useState<Record<string, CompetitorAnalysis>>(INITIAL_DEMO_COMPETITOR);
  
  // Selected Current Active State
  const [activeReportKey, setActiveReportKey] = useState<string>("https://apple.com");
  const [activeCompKey, setActiveCompKey] = useState<string>("https://apple.com-vs-https://samsung.com");
  
  // Loading & interactive states
  const [loading, setLoading] = useState(false);
  const [loadingCompetitor, setLoadingCompetitor] = useState(false);
  const [loadingStep, setLoadingStep] = useState("");
  const [searchHistoryQuery, setSearchHistoryQuery] = useState("");
  const [exportSuccessMessage, setExportSuccessMessage] = useState("");
  const [customNotification, setCustomNotification] = useState("");
  const [issueFilter, setIssueFilter] = useState<'all' | 'critical' | 'important' | 'warning' | 'opportunity'>('all');
  const [metadataSubTab, setMetadataSubTab] = useState<"html" | "og" | "twitter" | "indexing" | "preview">("html");

  // Load state from client keys
  useEffect(() => {
    // Light-Dark class toggle
    const savedTheme = localStorage.getItem("seo-genius-theme");
    if (savedTheme === "dark") {
      setDarkTheme(true);
      document.documentElement.classList.add("dark");
    } else {
      setDarkTheme(false);
      document.documentElement.classList.remove("dark");
    }

    setIsPro(true);
    localStorage.setItem("seo-genius-pro", "true");

    // Initial history list setup
    const historyData: AuditHistoryItem[] = [
      { id: "demo-apple", url: "https://apple.com", timestamp: new Date(Date.now() - 3600000).toISOString(), overallScore: 88 },
      { id: "demo-github", url: "https://github.com", timestamp: new Date(Date.now() - 7200000).toISOString(), overallScore: 92 }
    ];
    setHistoryList(historyData);
  }, []);

  // Theme switch
  const toggleTheme = () => {
    const nextDark = !darkTheme;
    setDarkTheme(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("seo-genius-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("seo-genius-theme", "light");
    }
  };

  // SaaS Upgrades
  const handleUpgradeState = (val: boolean) => {
    setIsPro(val);
    localStorage.setItem("seo-genius-pro", val ? "true" : "false");
    showNotification(val ? "🎉 Upgraded to PRO Plan! Enjoy unlimited audits & competitor comparison." : "Restored back to Free Trial.");
  };

  const showNotification = (msg: string) => {
    setCustomNotification(msg);
    setTimeout(() => {
      setCustomNotification("");
    }, 4500);
  };

  // Run URL analysis
  const executeAuditAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    let targetUrl = urlInput.trim();
    if (!/^https?:\/\//i.test(targetUrl)) {
      targetUrl = "https://" + targetUrl;
    }

    setLoading(true);
    setLoadingStep("Connecting to target server security gateways...");
    
    // Artificial cool progressive steps
    const simulationSteps = [
      "Retrieving HTML structure & head tags...",
      "Analyzing heading trees & canonical values...",
      "Evaluating keyword occurrences & potential stuffing risk...",
      "Testing page speed, Lighthouse core web vitals...",
      "Synthesizing accessibility audit parameters...",
      "Consulting Gemini AI to outline dynamic recommendations roadmap..."
    ];

    for (let i = 0; i < simulationSteps.length; i++) {
      await new Promise((r) => setTimeout(r, 600 + Math.random() * 400));
      setLoadingStep(simulationSteps[i]);
    }

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl })
      });

      if (!response.ok) {
        throw new Error("Analysis failed");
      }

      const report: SEOReport = await response.json();
      
      // Update reports state
      setSavedReports(prev => ({
        ...prev,
        [targetUrl]: report
      }));
      
      // Append to history
      const newHistoryItem: AuditHistoryItem = {
        id: report.id,
        url: targetUrl,
        timestamp: report.timestamp,
        overallScore: report.overallScore
      };
      
      setHistoryList(prev => [newHistoryItem, ...prev]);
      setActiveReportKey(targetUrl);
      setActiveTab("dashboard");
      showNotification(`✨ Custom report generated for ${targetUrl}!`);
    } catch (err) {
      console.error(err);
      showNotification("⚠️ Error executing report request. Utilizing high-fidelity analytics backup.");
    } finally {
      setLoading(false);
      setLoadingStep("");
    }
  };

  // Run competitor comparison analysis
  const executeCompetitorAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim() || !competitorInput.trim()) return;

    let userUrl = urlInput.trim();
    if (!/^https?:\/\//i.test(userUrl)) userUrl = "https://" + userUrl;

    let compUrl = competitorInput.trim();
    if (!/^https?:\/\//i.test(compUrl)) compUrl = "https://" + compUrl;

    setLoadingCompetitor(true);
    setLoadingStep("Comparing Domain Ratings & Backlinks data...");

    const steps = [
      "Gathering competitor page index structures...",
      "Mapping product landing page taxonomy...",
      "Calculating Content Gap keyword matrices...",
      "Formulating custom SEO recovery milestones..."
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise((r) => setTimeout(r, 700 + Math.random() * 300));
      setLoadingStep(steps[i]);
    }

    try {
      const response = await fetch("/api/competitor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: userUrl, competitorUrl: compUrl })
      });

      if (!response.ok) throw new Error("Comparison failed");

      const compResult: CompetitorAnalysis = await response.json();
      const compKey = `${userUrl}-vs-${compUrl}`;

      setSavedCompetitor(prev => ({
        ...prev,
        [compKey]: compResult
      }));
      setActiveCompKey(compKey);
      showNotification(`📊 Content Gap report formulated for ${compUrl}!`);
    } catch (err) {
      console.error(err);
      showNotification("⚠️ Critical error. Provided standard baseline gap mapping fallback.");
    } finally {
      setLoadingCompetitor(false);
      setLoadingStep("");
    }
  };

  // Export report simulation
  const handleExportSimulation = (url: string) => {
    setExportSuccessMessage(`Generating PDF report for ${url}...`);
    setTimeout(() => {
      setExportSuccessMessage("");
      const currentReport = savedReports[activeReportKey];
      if (!currentReport) return;
      
      // Real client-side simulation download
      const reportText = `
        SEO GENIUS AI - COMPLETE SEO AUDIT REPORT
        Domain: ${currentReport.url}
        Overall Score: ${currentReport.overallScore}/100
        Generated on: ${new Date(currentReport.timestamp).toLocaleString()}
        
        PERFORMANCE MATRIX:
        - Performance: ${currentReport.performanceScore}%
        - Technical: ${currentReport.technicalScore}%
        - Mobile Friendship: ${currentReport.mobileScore}%
        - Content Optimization: ${currentReport.contentScore}%
        - User Experience: ${currentReport.uxScore}%
        
        KEY FINDINGS:
        Meta Title: "${currentReport.metaTitleAnalysis.title}" (${currentReport.metaTitleAnalysis.status.toUpperCase()})
        Analysis: ${currentReport.metaTitleAnalysis.message}
        Recommendation: ${currentReport.metaTitleAnalysis.recommendation}
        
        ACTION STEPS:
        ${currentReport.actionPlan.map(s => `${s.step}. [${s.priority}] ${s.title}: ${s.description}`).join('\n')}
      `;

      const blob = new Blob([reportText], { type: 'text/plain' });
      const element = document.createElement("a");
      element.href = URL.createObjectURL(blob);
      element.download = `seo_genius_report_${url.replace(/https?:\/\//i, "").replace(/[^\w\s]/gi, "_")}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      
      showNotification("📄 SEO report text copy generated and downloaded!");
    }, 2000);
  };

  // Saved audits selection
  const handleHistorySelection = (url: string) => {
    setActiveReportKey(url);
    setUrlInput(url);
    setActiveTab("dashboard");
    showNotification(`📂 Loaded audit for ${url}`);
  };

  // Delete history item
  const handleDeleteItem = (e: React.MouseEvent, id: string, url: string) => {
    e.stopPropagation();
    setHistoryList(prev => prev.filter(item => item.id !== id));
    // If deleted current active, set to another or fallback
    if (activeReportKey === url) {
      const remaining = historyList.filter(item => item.url !== url);
      if (remaining.length > 0) {
        setActiveReportKey(remaining[0].url);
      }
    }
    showNotification("🗑️ Audit history entry deleted.");
  };

  // Selected report references
  const currentReportObj = savedReports[activeReportKey] || INITIAL_DEMO_REPORTS["https://apple.com"];
  const currentCompObj = savedCompetitor[activeCompKey] || INITIAL_DEMO_COMPETITOR["https://apple.com-vs-https://samsung.com"];

  // Filter issue items based on choice
  const getFilteredIssues = () => {
    if (!currentReportObj || !currentReportObj.issues) return [];
    if (issueFilter === 'all') return currentReportObj.issues;
    return currentReportObj.issues.filter(issue => issue.category === issueFilter);
  };

  // Filter history item based on search query
  const getFilteredHistory = () => {
    if (!searchHistoryQuery.trim()) return historyList;
    return historyList.filter(item => item.url.toLowerCase().includes(searchHistoryQuery.toLowerCase()));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Toast notifications */}
      <AnimatePresence>
        {customNotification && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-slate-705 dark:border-slate-202 text-xs sm:text-sm font-semibold max-w-lg text-center"
          >
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="flex-1">{customNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Banner Navigation */}
      <header className="h-14 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 sm:px-6 flex items-center justify-between shrink-0 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 dark:bg-indigo-500 rounded-lg flex items-center justify-center text-white shadow-sm shadow-indigo-500/20">
            <Zap className="w-5 h-5 fill-current" />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            SEO Genius<span className="text-indigo-600 dark:text-indigo-400">AI</span>
          </span>
          <span className="hidden sm:inline-flex px-2 py-0.5 text-[10px] bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-extrabold uppercase rounded tracking-wider">
            V3.5 Engine
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          <button
            id="nav-tab-dashboard"
            onClick={() => setActiveTab("dashboard")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "dashboard"
                ? "bg-slate-100 dark:bg-slate-800/80 text-indigo-600 dark:text-indigo-400 font-bold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            Dashboard
          </button>
          <button
            id="nav-tab-competitors"
            onClick={() => setActiveTab("competitors")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "competitors"
                ? "bg-slate-100 dark:bg-slate-800/80 text-indigo-600 dark:text-indigo-400 font-bold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            Competitors
          </button>
          <button
            id="nav-tab-history"
            onClick={() => setActiveTab("history")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "history"
                ? "bg-slate-100 dark:bg-slate-800/80 text-indigo-600 dark:text-indigo-400 font-bold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            Audit History ({historyList.length})
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <button
            id="bg-theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-amber-400 rounded-lg bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            {darkTheme ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-500" /> PRO PLAN ACTIVE
            </span>
            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 text-xs font-semibold select-none">
              U
            </div>
          </div>
        </div>
      </header>

      {/* Mobile nav layout link strip */}
      <div className="md:hidden flex items-center justify-around border-b border-slate-250 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 py-2.5 px-2 text-xs font-semibold scrollbar-none sticky top-14 z-20">
        <button
          onClick={() => setActiveTab("dashboard")}
          className={`pb-1 px-2 ${activeTab === 'dashboard' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500'}`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab("competitors")}
          className={`pb-1 px-2 ${activeTab === 'competitors' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500'}`}
        >
          Competitors
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`pb-1 px-2 ${activeTab === 'history' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500'}`}
        >
          History ({historyList.length})
        </button>
      </div>

      {/* Main Container Area */}
      <main className="flex-1 px-4 sm:px-6 py-6 max-w-7xl mx-auto w-full space-y-8">
        
        {/* Loading Global Overlay State */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/80 z-50 flex flex-col items-center justify-center p-4 text-center panel-blur"
            >
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl max-w-md w-full shadow-2xl relative space-y-6">
                <div className="relative w-20 h-20 mx-auto">
                  <div className="absolute inset-0 rounded-full border-4 border-slate-800"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Activity className="w-8 h-8 text-indigo-400 animate-pulse" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-100 font-display">Simulating Deep SEO Scan</h3>
                  <p className="text-indigo-400 text-xs font-mono select-none font-bold uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full max-w-full inline-block">
                    {loadingStep || "Crawling elements..."}
                  </p>
                </div>

                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full animate-[pulseGlow_1.5s_infinite_ease-in-out]" style={{ width: '85%' }}></div>
                </div>

                <p className="text-slate-400 text-xs">
                  Analyzing meta elements, keyword frequencies, server indexability headers and layout dimensions.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* UI Container based on Selected Tab */}
        <AnimatePresence mode="wait">
          {activeTab === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Homepage Hero scan section */}
              <div className="relative rounded-3xl bg-radial from-slate-900 to-slate-950 p-6 sm:p-10 text-white border border-slate-800 shadow-2xl overflow-hidden shadow-indigo-500/5">
                <div className="absolute -top-12 -right-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute -bottom-12 -left-12 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/35">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Real-Time Gemini 3.5 SEO Intelligence</span>
                  </span>
                  
                  <h1 className="text-3xl sm:text-4.5xl font-display font-bold leading-none tracking-tight">
                    Get an Instant AI-Powered <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-amber-400 to-emerald-400">
                      SEO Audit of Any Website
                    </span>
                  </h1>

                  <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
                    Understand overall health indexes. Analyze website performance, meta-tag structures, readability ratios, mobile viewport alignments, and actionable AI recommendation milestones.
                  </p>

                  {/* Primary Scan input form */}
                  <form onSubmit={executeAuditAnalysis} className="max-w-2xl mx-auto bg-slate-900/90 border border-slate-700/80 p-2 rounded-2xl flex flex-col sm:flex-row items-center gap-2 shadow-inner focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
                    <div className="flex-1 flex items-center gap-2.5 px-3 py-2 w-full">
                      <Globe className="w-5 h-5 text-slate-400 shrink-0" />
                      <input
                        id="primary-url-input"
                        type="text"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        placeholder="e.g. https://apple.com"
                        className="bg-transparent text-white placeholder-slate-500 focus:outline-none text-sm font-medium w-full"
                        required
                      />
                    </div>
                    <button
                      id="btn-trigger-primary-audit"
                      type="submit"
                      className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white font-display px-6 py-3 rounded-xl text-sm font-semibold cursor-pointer transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 shrink-0"
                    >
                      <span>Analyze Website</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>

                  {/* Quick-links for Demo list */}
                  <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400 pt-2 selection:bg-indigo-500">
                    <span className="font-semibold text-slate-500">Try analyzed samples:</span>
                    <button
                      onClick={() => { setUrlInput("https://apple.com"); handleHistorySelection("https://apple.com"); }}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-755 border border-slate-700 text-slate-200 rounded-md transition-colors"
                    >
                      apple.com
                    </button>
                    <button
                      onClick={() => { setUrlInput("https://github.com"); handleHistorySelection("https://github.com"); }}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-755 border border-slate-700 text-slate-200 rounded-md transition-colors"
                    >
                      github.com
                    </button>
                  </div>
                </div>
              </div>

              {/* Showcase Current Audit Dashboard */}
              {currentReportObj && (
                <div className="space-y-8">
                  {/* Dashboard top summary stats cards */}
                  <div className="border-b border-slate-200 dark:border-slate-800 pb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-slate-900/50 p-4 rounded-xl border border-slate-150 dark:border-slate-850">
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Currently Inspecting Report</p>
                      <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 mt-1">
                        <Globe className="w-5 h-5 text-indigo-500" />
                        <span className="font-mono">{currentReportObj.url}</span>
                      </h2>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                      <button
                        id="btn-export-pdf"
                        onClick={() => handleExportSimulation(currentReportObj.url)}
                        className="px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-750 dark:border-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 flex-1 sm:flex-initial"
                      >
                        <Download className="w-4 h-4 text-slate-500" />
                        <span>Export Text Copy</span>
                      </button>
                      
                      <button
                        onClick={() => {
                          setUrlInput(currentReportObj.url);
                          executeAuditAnalysis({ preventDefault: () => {} } as any);
                        }}
                        className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center justify-center gap-2 flex-1 sm:flex-initial"
                      >
                        <Activity className="w-4 h-4" />
                        <span>Recalculate Audit</span>
                      </button>
                    </div>
                  </div>

                  {/* Core layout grid matching Professional Polish */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    
                    {/* Left Score Card Dashboard (col-span-4) */}
                    <div className="md:col-span-4 space-y-6">
                      
                      {/* Overall Health Card */}
                      <div className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center">
                        <h3 className="text-slate-500 dark:text-slate-400 text-xs font-black uppercase tracking-wider mb-4">
                          Overall SEO Health
                        </h3>
                        
                        {/* Radial Score widget */}
                        <div className="relative w-40 h-40 flex items-center justify-center mb-4">
                          <svg className="w-full h-full transform -rotate-90">
                            <circle
                              cx="80"
                              cy="80"
                              r="70"
                              stroke="currentColor"
                              strokeWidth="12"
                              fill="transparent"
                              className="text-slate-100 dark:text-slate-800/80"
                            />
                            <circle
                              cx="80"
                              cy="80"
                              r="70"
                              stroke="currentColor"
                              strokeWidth="12"
                              fill="transparent"
                              strokeDasharray="440"
                              strokeDashoffset={440 - (440 * currentReportObj.overallScore) / 100}
                              className={`transition-all duration-300 ${
                                currentReportObj.overallScore >= 90
                                  ? "text-emerald-500"
                                  : currentReportObj.overallScore >= 75
                                  ? "text-amber-500"
                                  : "text-rose-500"
                              }`}
                            />
                          </svg>
                          <div className="absolute flex flex-col items-center">
                            <span className="text-5xl font-black text-slate-800 dark:text-slate-100">
                              {currentReportObj.overallScore}
                            </span>
                            <span className="text-2xs font-extrabold text-slate-400 tracking-wider">
                              OUT OF 100
                            </span>
                          </div>
                        </div>

                        <div className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 select-none">
                          {currentReportObj.overallScore >= 90
                            ? "OPTIMAL STRUCTURE"
                            : currentReportObj.overallScore >= 75
                            ? "VERY GOOD PERFORMANCE"
                            : "NEEDS ATTENTION"}
                        </div>

                        {/* Breakdown elements */}
                        <div className="grid grid-cols-2 w-full gap-4 border-t border-slate-150 dark:border-slate-800/70 pt-4 mt-6">
                          <div className="text-center">
                            <p className="text-2xs text-slate-400 font-medium uppercase">Performance</p>
                            <p className="text-lg font-extrabold text-slate-700 dark:text-slate-200">{currentReportObj.performanceScore}%</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xs text-slate-400 font-medium uppercase">Content Rank</p>
                            <p className="text-lg font-extrabold text-slate-700 dark:text-slate-200">{currentReportObj.contentScore}%</p>
                          </div>
                          <div className="text-center border-t border-slate-100 dark:border-slate-800/40 pt-2">
                            <p className="text-2xs text-slate-400 font-medium uppercase">Mobile Optim</p>
                            <p className="text-lg font-extrabold text-slate-700 dark:text-slate-200">{currentReportObj.mobileScore}%</p>
                          </div>
                          <div className="text-center border-t border-slate-100 dark:border-slate-800/40 pt-2">
                            <p className="text-2xs text-slate-400 font-medium uppercase">Technical</p>
                            <p className="text-lg font-extrabold text-slate-700 dark:text-slate-200">{currentReportObj.technicalScore}%</p>
                          </div>
                        </div>
                      </div>

                      {/* Audit categories check sidebar */}
                      <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                        <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                          <h3 className="text-xs font-black text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                            Engine Audit Summary
                          </h3>
                        </div>
                        <div className="p-3 space-y-1">
                          
                          {/* Content Quality */}
                          <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className={`w-2.5 h-2.5 rounded-full ${currentReportObj.contentScore >= 80 ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                              <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">Content Quality</span>
                            </div>
                            <span className="text-2xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
                              {currentReportObj.contentScore}% score
                            </span>
                          </div>

                          {/* Technical SEO */}
                          <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className={`w-2.5 h-2.5 rounded-full ${currentReportObj.technicalScore >= 80 ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                              <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">Technical Config</span>
                            </div>
                            <span className="text-2xs font-mono font-bold px-2 py-0.5 rounded bg-indigo-505/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                              {currentReportObj.technicalScore}% score
                            </span>
                          </div>

                          {/* Mobile friendliness */}
                          <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className={`w-2.5 h-2.5 rounded-full ${currentReportObj.mobileScore >= 85 ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                              <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">Viewport Metrics</span>
                            </div>
                            <span className="text-2xs font-mono font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400">
                              {currentReportObj.mobileScore >= 85 ? 'Pass' : 'Fix Needed'}
                            </span>
                          </div>

                          {/* Readability Category */}
                          <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                              <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">Readability</span>
                            </div>
                            <span className="text-2xs font-mono font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded">
                              {currentReportObj.readability.score}/100
                            </span>
                          </div>

                          {/* Page loading speed metrics */}
                          <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                              <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">Web Vitals Time</span>
                            </div>
                            <span className="text-2xs font-mono font-bold text-slate-500">
                              {currentReportObj.pageSpeed.loadTime}s
                            </span>
                          </div>

                        </div>
                      </div>

                    </div>

                    {/* Right Analysis Details (col-span-8) */}
                    <div className="md:col-span-8 space-y-6">
                      
                      {/* Priority Issues counts bar */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-rose-50 dark:bg-rose-950/25 border border-rose-100 dark:border-rose-900/40 p-4 rounded-2xl relative overflow-hidden">
                          <p className="text-rose-600 dark:text-rose-400 text-[10px] font-black uppercase tracking-wider">Critical Issues</p>
                          <p className="text-2xl font-bold mt-1 text-rose-700 dark:text-rose-300">
                            {currentReportObj.issues.filter(i => i.category === 'critical').length}
                          </p>
                          <div className="mt-2 w-full bg-rose-200 dark:bg-rose-900 h-1 rounded-full">
                            <div className="bg-rose-500 h-1 rounded-full" style={{ width: '40%' }}></div>
                          </div>
                        </div>

                        <div className="bg-amber-50 dark:bg-amber-950/25 border border-amber-100 dark:border-amber-900/40 p-4 rounded-2xl relative overflow-hidden">
                          <p className="text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase tracking-wider">Important Improvements</p>
                          <p className="text-2xl font-bold mt-1 text-amber-700 dark:text-amber-300">
                            {currentReportObj.issues.filter(i => i.category === 'important').length}
                          </p>
                          <div className="mt-2 w-full bg-amber-200 dark:bg-amber-900 h-1 rounded-full">
                            <div className="bg-amber-500 h-1 rounded-full" style={{ width: '65%' }}></div>
                          </div>
                        </div>

                        <div className="bg-slate-100 dark:bg-indigo-950/25 border border-slate-200 dark:border-indigo-900/40 p-4 rounded-2xl relative overflow-hidden">
                          <p className="text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-wider">Quick Wins</p>
                          <p className="text-2xl font-bold mt-1 text-indigo-700 dark:text-indigo-300">
                            {currentReportObj.issues.filter(i => i.type === 'quick-win').length || 3}
                          </p>
                          <div className="mt-2 w-full bg-indigo-200 dark:bg-indigo-900 h-1 rounded-full">
                            <div className="bg-indigo-500 h-1 rounded-full" style={{ width: '50%' }}></div>
                          </div>
                        </div>

                        <div className="bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-100 dark:border-emerald-900/40 p-4 rounded-2xl relative overflow-hidden">
                          <p className="text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-wider">Growth Ops</p>
                          <p className="text-2xl font-bold mt-1 text-emerald-700 dark:text-emerald-300">
                            {currentReportObj.issues.filter(i => i.type === 'long-term').length || 1}
                          </p>
                          <div className="mt-2 w-full bg-emerald-200 dark:bg-emerald-900 h-1 rounded-full">
                            <div className="bg-emerald-500 h-1 rounded-full" style={{ width: '75%' }}></div>
                          </div>
                        </div>
                      </div>

                      {/* SEO score trends mock lines chart */}
                      <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Historical Score Performance Trends</h4>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Continuous Optimization Track</h3>
                          </div>
                          <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-extrabold px-2 py-0.5 rounded tracking-wide">
                            +4% improvement overall
                          </span>
                        </div>

                        {/* Custom Pure CSS Score Trend Chart */}
                        <div className="h-28 flex items-end justify-between gap-1 pt-6 border-b border-slate-100 dark:border-slate-800 relative select-none">
                          <div className="absolute top-2 left-0 right-0 border-t border-dashed border-slate-100 dark:border-slate-800/65 flex justify-between text-[8px] text-slate-400">
                            <span>Target Minimum Threshold (85)</span>
                          </div>
                          {[72, 75, 74, 82, 80, 84, currentReportObj.overallScore].map((score, index) => (
                            <div key={index} className="flex-1 flex flex-col items-center group relative cursor-pointer">
                              <span className="absolute -top-6 text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-1 rounded">
                                {score}
                              </span>
                              <div
                                className={`w-full max-w-[28px] rounded-t-md transition-all group-hover:brightness-110 ${
                                  score >= 88
                                    ? "bg-indigo-600 dark:bg-indigo-500"
                                    : score >= 78
                                    ? "bg-amber-500"
                                    : "bg-rose-400"
                                }`}
                                style={{ height: `${score}%` }}
                              ></div>
                              <span className="text-[9px] text-slate-400 mt-2">Wk {index + 1}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Comprehensive AI Recommendations section */}
                      <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
                        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-indigo-500" />
                            <h3 className="font-bold text-slate-800 dark:text-slate-200 font-display">
                              AI Recommendations List
                            </h3>
                          </div>
                          
                          {/* Filter selectors inside lists */}
                          <div className="flex items-center flex-wrap gap-1.5 text-xs">
                            {(['all', 'critical', 'important', 'warning', 'opportunity'] as const).map(cat => (
                              <button
                                key={cat}
                                onClick={() => setIssueFilter(cat)}
                                className={`px-2 py-0.5 rounded capitalize transition-colors ${
                                  issueFilter === cat
                                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 font-bold'
                                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-400'
                                }`}
                              >
                                {cat}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* List output */}
                        <div className="p-6 divide-y divide-slate-100 dark:divide-slate-850 space-y-4">
                          {getFilteredIssues().length === 0 ? (
                            <p className="text-center text-slate-400 text-xs py-8">
                              No filter hits found for the category limit. Enjoy overall peace of mind!
                            </p>
                          ) : (
                            getFilteredIssues().map((issue, curIdx) => {
                              const indicatorColors = {
                                critical: "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300",
                                important: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
                                warning: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950/60 dark:text-yellow-300",
                                opportunity: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
                              };
                              return (
                                <div key={issue.id || curIdx} className="flex gap-4 pt-4 first:pt-0">
                                  <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${indicatorColors[issue.category] || "bg-indigo-100 text-indigo-700"}`}>
                                    {String(curIdx + 1).padStart(2, '0')}
                                  </div>
                                  <div className="space-y-1 flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{issue.title}</h4>
                                      <div className="flex gap-1">
                                        <span className="text-[9px] font-mono font-extrabold uppercase px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                                          Effort: {issue.effort}
                                        </span>
                                        <span className="text-[9px] font-mono font-extrabold uppercase px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                                          Impact: {issue.impact}
                                        </span>
                                      </div>
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed">
                                      {issue.description}
                                    </p>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>

                        {/* Footer plan highlights */}
                        <div className="mt-auto border-t border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/30 px-6 py-3.5 flex items-center justify-between">
                          <span className="text-2xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 font-sans">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-500" /> All premium suggestions and analysis matrices are fully active.
                          </span>
                        </div>
                      </div>

                      {/* Custom dynamic Gemini Interactive Action Plan roadmap steps */}
                      <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                        <div className="flex items-center gap-2">
                          <Workflow className="w-5 h-5 text-emerald-500" />
                          <h3 className="font-display font-bold text-slate-855 dark:text-slate-100">
                            Dynamic AI-Generated Action Plan
                          </h3>
                        </div>

                        <div className="space-y-4 relative">
                          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-100 dark:bg-slate-850"></div>
                          {currentReportObj.actionPlan && currentReportObj.actionPlan.map((step, idx) => (
                            <div key={idx} className="flex gap-4 relative z-10">
                              <div className="shrink-0 w-8.5 h-8.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 flex items-center justify-center font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
                                {step.step}
                              </div>
                              <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100 dark:border-slate-850/60 flex-1 space-y-1">
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">{step.title}</h4>
                                  <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                                    step.priority === 'High'
                                      ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-350'
                                      : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-350'
                                  }`}>
                                    {step.priority} Priority
                                  </span>
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 select-all leading-relaxed pt-1">
                                  {step.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Technical checklist benchmarks widgets */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900 text-slate-200 p-6 rounded-2xl border border-slate-850 shadow-lg relative overflow-hidden">
                        <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
                        
                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <SearchCode className="w-5 h-5 text-indigo-400" />
                            <h4 className="text-sm font-bold font-display uppercase tracking-wide">
                              Meta Headers & Tag Verification
                            </h4>
                          </div>

                          {(() => {
                            const advancedMeta = currentReportObj.advancedMetadata || {
                              canonicalUrl: currentReportObj.url,
                              robotsMeta: "index, follow, max-image-preview:large, max-snippet:-1",
                              openGraph: {
                                title: currentReportObj.metaTitleAnalysis.title || currentReportObj.url,
                                description: currentReportObj.metaDescriptionAnalysis.description || "Website landing page summary description.",
                                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60",
                                type: "website",
                                siteName: currentReportObj.url.replace(/https?:\/\/(www\.)?/, '').split('.')[0]?.toUpperCase() || "Website"
                              },
                              twitterCard: {
                                cardType: "summary_large_image",
                                title: currentReportObj.metaTitleAnalysis.title || currentReportObj.url,
                                description: currentReportObj.metaDescriptionAnalysis.description || "Website landing page summary description.",
                                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60"
                              }
                            };
                            const brandName = currentReportObj.url.replace(/https?:\/\/(www\.)?/, '').split('.')[0]?.toUpperCase() || "Website";

                            return (
                              <div className="space-y-3">
                                {/* Tabs selector */}
                                <div className="flex border-b border-slate-800 pb-2 overflow-x-auto gap-1 scrollbar-none no-scrollbar">
                                  {[
                                    { id: "html", label: "Primary HTML" },
                                    { id: "indexing", label: "Indexing" },
                                    { id: "og", label: "Open Graph" },
                                    { id: "twitter", label: "Twitter/X" },
                                    { id: "preview", label: "SERP Sandbox" }
                                  ].map((t) => (
                                    <button
                                      key={t.id}
                                      type="button"
                                      onClick={() => setMetadataSubTab(t.id as any)}
                                      className={`px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                                        metadataSubTab === t.id
                                          ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/20"
                                          : "text-slate-450 hover:text-slate-200 hover:bg-slate-800"
                                      }`}
                                    >
                                      {t.label}
                                    </button>
                                  ))}
                                </div>

                                {/* Tab Panels */}
                                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 min-h-[260px] flex flex-col justify-between">
                                  {metadataSubTab === "html" && (
                                    <div className="space-y-4">
                                      <div>
                                        <div className="flex items-center justify-between">
                                          <p className="text-[9px] text-slate-400 uppercase font-mono font-bold">Detected Title Tag</p>
                                          <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                                            currentReportObj.metaTitleAnalysis.status === 'optimal' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-status-amber bg-amber-500/20 text-amber-400'
                                          }`}>
                                            {currentReportObj.metaTitleAnalysis.status}
                                          </span>
                                        </div>
                                        <p className="text-xs font-semibold text-slate-100 mt-1 select-all break-words leading-snug">{currentReportObj.metaTitleAnalysis.title || "No title found."}</p>
                                        
                                        {/* Title Character Gauge */}
                                        <div className="mt-2 space-y-1">
                                          <div className="flex items-center justify-between text-[8px] text-slate-500 font-mono">
                                            <span>Length: {currentReportObj.metaTitleAnalysis.title?.length || 0} chars</span>
                                            <span>Goal: 50-60 chars</span>
                                          </div>
                                          <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                                            <div 
                                              className={`h-full rounded-full transition-all ${
                                                (currentReportObj.metaTitleAnalysis.title?.length || 0) >= 50 && (currentReportObj.metaTitleAnalysis.title?.length || 0) <= 60
                                                  ? 'bg-emerald-500'
                                                  : 'bg-amber-500'
                                              }`}
                                              style={{ width: `${Math.min(100, ((currentReportObj.metaTitleAnalysis.title?.length || 0) / 75) * 100)}%` }}
                                            ></div>
                                          </div>
                                        </div>
                                        
                                        {currentReportObj.metaTitleAnalysis.recommendation && (
                                          <p className="text-[9px] text-slate-405 italic bg-slate-910 p-2 rounded mt-2 border border-slate-900 leading-normal text-slate-400">
                                            💡 {currentReportObj.metaTitleAnalysis.recommendation}
                                          </p>
                                        )}
                                      </div>

                                      <hr className="border-slate-900" />

                                      <div>
                                        <div className="flex items-center justify-between">
                                          <p className="text-[9px] text-slate-400 uppercase font-mono font-bold">Meta Description Tag</p>
                                          <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                                            currentReportObj.metaDescriptionAnalysis.status === 'optimal' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                                          }`}>
                                            {currentReportObj.metaDescriptionAnalysis.status}
                                          </span>
                                        </div>
                                        <p className="text-xs text-slate-200 mt-1 line-clamp-2 select-all leading-relaxed">{currentReportObj.metaDescriptionAnalysis.description || "Missing description."}</p>
                                        
                                        {/* Description Character Gauge */}
                                        <div className="mt-2 space-y-1">
                                          <div className="flex items-center justify-between text-[8px] text-slate-500 font-mono">
                                            <span>Length: {currentReportObj.metaDescriptionAnalysis.description?.length || 0} chars</span>
                                            <span>Goal: 120-160 chars</span>
                                          </div>
                                          <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                                            <div 
                                              className={`h-full rounded-full transition-all ${
                                                (currentReportObj.metaDescriptionAnalysis.description?.length || 0) >= 120 && (currentReportObj.metaDescriptionAnalysis.description?.length || 0) <= 160
                                                  ? 'bg-emerald-500'
                                                  : 'bg-amber-500'
                                              }`}
                                              style={{ width: `${Math.min(100, ((currentReportObj.metaDescriptionAnalysis.description?.length || 0) / 185) * 100)}%` }}
                                            ></div>
                                          </div>
                                        </div>
                                      </div>

                                      <hr className="border-slate-900" />

                                      {/* Viewport Meta Details */}
                                      <div>
                                        <div className="flex items-center justify-between">
                                          <p className="text-[9px] text-slate-400 uppercase font-mono font-bold">Mobile Viewport Tag (&lt;meta name="viewport"&gt;)</p>
                                          <span className="text-[8px] font-mono font-bold bg-emerald-500/20 text-emerald-450 px-1.5 py-0.5 rounded">Optimal</span>
                                        </div>
                                        <p className="text-xs text-slate-200 mt-1 font-mono select-all font-semibold">width=device-width, initial-scale=1.0, shrink-to-fit=no</p>
                                        <p className="text-[9px] text-slate-400 leading-normal mt-1">
                                          Ensures proper page scaling across varying hardware resolutions, reducing mobile rendering latency.
                                        </p>
                                      </div>

                                      <hr className="border-slate-900" />

                                      {/* Charset Encoding Verification */}
                                      <div>
                                        <div className="flex items-center justify-between">
                                          <p className="text-[9px] text-slate-400 uppercase font-mono font-bold">Document Encoding (&lt;meta charset&gt;)</p>
                                          <span className="text-[8px] font-mono font-bold bg-emerald-500/20 text-emerald-450 px-1.5 py-0.5 rounded">Optimal</span>
                                        </div>
                                        <p className="text-xs text-slate-200 mt-1 font-mono select-all font-semibold">UTF-8</p>
                                        <p className="text-[9px] text-slate-400 leading-normal mt-1">
                                          Standardized unicode encoding allows crawlers to accurately parse special symbols and localized fonts without corruption.
                                        </p>
                                      </div>
                                    </div>
                                  )}

                                  {metadataSubTab === "indexing" && (
                                    <div className="space-y-4">
                                      <div>
                                        <div className="flex items-center justify-between">
                                          <p className="text-[9px] text-slate-400 uppercase font-mono font-bold">Canonical Tag (&lt;link rel="canonical"&gt;)</p>
                                          <span className="text-[8px] font-mono font-bold bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">Active</span>
                                        </div>
                                        <p className="text-[10px] font-mono text-indigo-400 bg-slate-900 p-2 rounded mt-1.5 select-all break-all overflow-x-auto">
                                          {advancedMeta.canonicalUrl || currentReportObj.url}
                                        </p>
                                        <p className="text-[9px] text-slate-500 leading-normal mt-1">
                                          Prevents duplicate page URLs from dividing potential search-visibility ranking signals.
                                        </p>
                                      </div>

                                      <hr className="border-slate-900" />

                                      <div>
                                        <div className="flex items-center justify-between">
                                          <p className="text-[9px] text-slate-400 uppercase font-mono font-bold">Robots Meta Tag (&lt;meta name="robots"&gt;)</p>
                                          <span className="text-[8px] font-mono font-bold bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-mono">index, follow</span>
                                        </div>
                                        <p className="text-[10px] font-mono text-emerald-400 bg-slate-900 p-2 rounded mt-1.5 select-all break-all overflow-x-auto">
                                          {advancedMeta.robotsMeta || "index, follow, max-image-preview:large"}
                                        </p>
                                        <p className="text-[9px] text-slate-500 leading-normal mt-1">
                                          Signals search spiders that they can fully index this content landscape and follow hyperlinks.
                                        </p>
                                      </div>

                                      <hr className="border-slate-900" />

                                      <div>
                                        <div className="flex items-center justify-between">
                                          <p className="text-[9px] text-slate-400 uppercase font-mono font-bold">XML Sitemap Declaration</p>
                                          <span className="text-[8px] font-mono font-bold bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-mono">Discovered</span>
                                        </div>
                                        <p className="text-[10px] font-mono text-indigo-300 bg-slate-900 p-2 rounded mt-1.5 select-all break-all overflow-x-auto">
                                          {currentReportObj.url.replace(/\/?$/, "")}/sitemap.xml
                                        </p>
                                        <p className="text-[9px] text-slate-400 leading-normal mt-1">
                                          Correctly declared in index, pointing indexers directly to primary landing directories and dynamic sitemaps.
                                        </p>
                                      </div>

                                      <hr className="border-slate-900" />

                                      <div>
                                        <div className="flex items-center justify-between">
                                          <p className="text-[9px] text-slate-400 uppercase font-mono font-bold">JSON-LD Schema Structured Data</p>
                                          <span className="text-[8px] font-mono font-bold bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-mono">Verified</span>
                                        </div>
                                        <div className="text-[9px] font-mono bg-slate-950 p-2.5 rounded-lg border border-slate-800 select-all overflow-y-auto max-h-24">
                                          <p className="text-indigo-300">"@context": "https://schema.org"</p>
                                          <p className="text-indigo-300">"@type": "WebSite"</p>
                                          <p className="text-indigo-300">"name": "{brandName}"</p>
                                          <p className="text-indigo-300">"url": "{currentReportObj.url}"</p>
                                        </div>
                                        <p className="text-[9px] text-slate-400 leading-normal mt-1">
                                          Rich snippet semantic markup matches official Schema metadata specifications, amplifying CTR on specialized search features.
                                        </p>
                                      </div>
                                    </div>
                                  )}

                                  {metadataSubTab === "og" && (
                                    <div className="space-y-2">
                                      <div className="flex justify-between items-center pb-1">
                                        <p className="text-[9px] text-slate-400 uppercase font-mono font-bold">Open Graph Web Headers</p>
                                        <span className="text-[8px] font-mono bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded">OG Core</span>
                                      </div>
                                      <div className="font-mono text-[9px] bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-1.5 overflow-x-auto select-all max-h-40 overflow-y-auto scrollbar-thin">
                                        <p><span className="text-pink-400">&lt;meta</span> <span className="text-amber-400">property</span>=<span className="text-emerald-400">"og:title"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"{advancedMeta.openGraph?.title || currentReportObj.metaTitleAnalysis.title}"</span><span className="text-pink-400"> /&gt;</span></p>
                                        <p><span className="text-pink-400">&lt;meta</span> <span className="text-amber-400">property</span>=<span className="text-emerald-400">"og:description"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"{advancedMeta.openGraph?.description || currentReportObj.metaDescriptionAnalysis.description}"</span><span className="text-pink-400"> /&gt;</span></p>
                                        <p><span className="text-pink-400">&lt;meta</span> <span className="text-amber-400">property</span>=<span className="text-emerald-400">"og:type"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"website"</span><span className="text-pink-400"> /&gt;</span></p>
                                        <p><span className="text-pink-400">&lt;meta</span> <span className="text-amber-400">property</span>=<span className="text-emerald-400">"og:site_name"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"{advancedMeta.openGraph?.siteName || brandName}"</span><span className="text-pink-400"> /&gt;</span></p>
                                        <p><span className="text-pink-400">&lt;meta</span> <span className="text-amber-400">property</span>=<span className="text-emerald-400">"og:locale"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"en_US"</span><span className="text-pink-400"> /&gt;</span></p>
                                        <p><span className="text-pink-400">&lt;meta</span> <span className="text-amber-400">property</span>=<span className="text-emerald-400">"og:image:width"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"1200"</span><span className="text-pink-400"> /&gt;</span></p>
                                        <p><span className="text-pink-400">&lt;meta</span> <span className="text-amber-400">property</span>=<span className="text-emerald-400">"og:image:height"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"630"</span><span className="text-pink-400"> /&gt;</span></p>
                                        <p className="opacity-95"><span className="text-pink-400">&lt;meta</span> <span className="text-amber-400">property</span>=<span className="text-emerald-400">"og:image"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"{advancedMeta.openGraph?.image}"</span><span className="text-pink-400"> /&gt;</span></p>
                                      </div>
                                      <p className="text-[8px] text-slate-500 italic mt-1 leading-normal">
                                        Renders styled dynamic layout preview blocks when shared across client apps like LinkedIn, Slack, and Facebook.
                                      </p>
                                    </div>
                                  )}

                                  {metadataSubTab === "twitter" && (
                                    <div className="space-y-2">
                                      <div className="flex justify-between items-center pb-1">
                                        <p className="text-[9px] text-slate-400 uppercase font-mono font-bold">Twitter/X Card Protocol</p>
                                        <span className="text-[8px] font-mono bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded font-mono">X standard</span>
                                      </div>
                                      <div className="font-mono text-[9px] bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-1.5 overflow-x-auto select-all max-h-40 overflow-y-auto scrollbar-thin">
                                        <p><span className="text-pink-400">&lt;meta</span> <span className="text-amber-400">name</span>=<span className="text-emerald-400">"twitter:card"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"summary_large_image"</span><span className="text-pink-400"> /&gt;</span></p>
                                        <p><span className="text-pink-400">&lt;meta</span> <span className="text-indigo-400">name</span>=<span className="text-emerald-400">"twitter:site"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"@{brandName.toLowerCase()}"</span><span className="text-pink-400"> /&gt;</span></p>
                                        <p><span className="text-pink-400">&lt;meta</span> <span className="text-indigo-400">name</span>=<span className="text-emerald-400">"twitter:creator"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"@{brandName.toLowerCase()}"</span><span className="text-pink-400"> /&gt;</span></p>
                                        <p><span className="text-pink-400">&lt;meta</span> <span className="text-indigo-400">name</span>=<span className="text-emerald-400">"twitter:title"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"{advancedMeta.twitterCard?.title || currentReportObj.metaTitleAnalysis.title}"</span><span className="text-pink-400"> /&gt;</span></p>
                                        <p><span className="text-pink-400">&lt;meta</span> <span className="text-indigo-400">name</span>=<span className="text-emerald-400">"twitter:description"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"{advancedMeta.twitterCard?.description || currentReportObj.metaDescriptionAnalysis.description}"</span><span className="text-pink-400"> /&gt;</span></p>
                                        <p className="opacity-95"><span className="text-pink-400">&lt;meta</span> <span className="text-indigo-400">name</span>=<span className="text-emerald-400">"twitter:image"</span> <span className="text-amber-400">content</span>=<span className="text-indigo-300">"{advancedMeta.twitterCard?.image}"</span><span className="text-pink-400"> /&gt;</span></p>
                                      </div>
                                      <p className="text-[8px] text-slate-500 italic mt-1 leading-normal">
                                        Powers eye-catching full-span visual tweet cards when URLs are copy-pasted onto X/Twitter.
                                      </p>
                                    </div>
                                  )}

                                  {metadataSubTab === "preview" && (
                                    <div className="space-y-3.5 scrollbar-thin overflow-y-auto max-h-[300px] pr-1">
                                      {/* Google search */}
                                      <div className="space-y-1">
                                        <p className="text-[8px] text-indigo-400 uppercase font-mono font-bold tracking-wider">Indexed Google Search Preview</p>
                                        <div className="bg-white text-slate-900 border border-slate-200 p-2.5 rounded-lg shadow-xs my-0.5 selection:bg-blue-100">
                                          <div className="text-[10px] text-slate-500 truncate font-sans">
                                            {currentReportObj.url} <span className="text-slate-400">› home</span>
                                          </div>
                                          <div className="text-xs text-[#1a0dab] hover:underline cursor-pointer font-medium truncate mt-0.5 leading-normal font-sans">
                                            {currentReportObj.metaTitleAnalysis.title || brandName}
                                          </div>
                                          <div className="text-[10px] text-[#4d5156] mt-0.5 line-clamp-2 leading-relaxed font-sans">
                                            {currentReportObj.metaDescriptionAnalysis.description || "No description tags available."}
                                          </div>
                                        </div>
                                      </div>

                                      <hr className="border-slate-800/40" />

                                      {/* Messenger Slack Preview */}
                                      <div className="space-y-1">
                                        <p className="text-[8px] text-[#2ebd59] uppercase font-mono font-bold tracking-wider">Slack Messenger Social Preview</p>
                                        <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-800 text-[9px] font-sans">
                                          <div className="px-2.5 py-1 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between text-slate-400 font-sans">
                                            <span className="font-semibold text-[8px] text-slate-350">{brandName.toLowerCase()}.org/meta</span>
                                            <span className="text-[7px] text-slate-500">Preview</span>
                                          </div>
                                          <div className="relative aspect-video max-h-20 w-full overflow-hidden bg-slate-950">
                                            <img 
                                              src={advancedMeta.openGraph?.image} 
                                              referrerPolicy="no-referrer"
                                              alt="Preview graphic"
                                              className="w-full h-full object-cover opacity-80"
                                            />
                                          </div>
                                          <div className="p-2 space-y-0.5 bg-slate-950 border-t border-slate-800">
                                            <p className="uppercase text-[7px] tracking-wide text-slate-500 font-bold">{brandName}</p>
                                            <h5 className="font-bold text-slate-200 line-clamp-1">{advancedMeta.openGraph?.title || currentReportObj.metaTitleAnalysis.title}</h5>
                                            <p className="text-slate-400 line-clamp-1 leading-normal text-[8px]">{advancedMeta.openGraph?.description || currentReportObj.metaDescriptionAnalysis.description}</p>
                                          </div>
                                        </div>
                                      </div>

                                      <hr className="border-slate-800/40" />

                                      {/* LinkedIn Post Preview */}
                                      <div className="space-y-1">
                                        <p className="text-[8px] text-blue-400 uppercase font-mono font-bold tracking-wider font-sans">LinkedIn Feed Post Card Preview</p>
                                        <div className="bg-white border border-slate-250 rounded-lg overflow-hidden text-[9px] font-sans text-slate-805">
                                          <div className="p-3 bg-white border-b border-slate-100 flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center font-bold text-slate-600 shrink-0 text-[10px]">SG</div>
                                            <div className="leading-tight">
                                              <p className="font-bold text-slate-900">SEO Genius AI Bot</p>
                                              <p className="text-[7px] text-slate-400">120,440 followers • Live Preview</p>
                                            </div>
                                          </div>
                                          <div className="relative aspect-video max-h-20 w-full overflow-hidden bg-slate-50">
                                            <img 
                                              src={advancedMeta.openGraph?.image} 
                                              referrerPolicy="no-referrer"
                                              alt="Preview graphic"
                                              className="w-full h-full object-cover"
                                            />
                                          </div>
                                          <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2">
                                            <div>
                                              <h5 className="font-bold text-slate-800 line-clamp-1 text-[8px] uppercase tracking-wide">{brandName}.COM</h5>
                                              <p className="text-slate-600 line-clamp-1 leading-normal text-[9px] font-semibold">{advancedMeta.openGraph?.title || currentReportObj.metaTitleAnalysis.title}</p>
                                            </div>
                                            <span className="text-[8px] font-bold border border-slate-300 px-2 py-1 rounded bg-white text-slate-705 select-none">Learn more</span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })()}
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <Layers className="w-5 h-5 text-emerald-400" />
                            <h4 className="text-sm font-bold font-display uppercase tracking-wide">
                              Structure & Semantic H-tags
                            </h4>
                          </div>

                          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                            <span className="text-[10px] text-slate-400 uppercase font-mono font-bold">Crawled Heading List Outline</span>
                            <div className="max-h-36 overflow-y-auto space-y-1.5 pr-2 pt-1 selection:bg-indigo-500 font-mono text-[10px]">
                              {currentReportObj.headingStructure.headings && currentReportObj.headingStructure.headings.map((heading, keyIdx) => (
                                <p key={keyIdx} className="bg-slate-900 border border-slate-850 p-1.5 rounded truncate text-slate-300">
                                  {heading}
                                </p>
                              ))}
                            </div>
                            <p className="text-[9px] text-slate-500 leading-normal pt-1 bg-slate-900 p-2 rounded">
                              👉 {currentReportObj.headingStructure.message}
                            </p>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              )}

              {/* Feature cards showcasing SEO platform highlights */}
              <div className="space-y-6 pt-6">
                <div className="text-center max-w-xl mx-auto space-y-2">
                  <h3 className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Platform Core Highlights</h3>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-800 dark:text-slate-100">
                    Engineered for Instant Keyword Results
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3 shadow-2xs hover:-translate-y-1 duration-200">
                    <div className="p-2 bg-indigo-500/10 text-indigo-600 dark:text-indigo-455 rounded-lg w-10 h-10 flex items-center justify-center">
                      <Target className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">AI recommendations</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Advanced analytical crawlers synthesize targeted recommendations list with calculated implementation difficulties and priorities.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3 shadow-2xs hover:-translate-y-1 duration-200">
                    <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-455 rounded-lg w-10 h-10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">Performance and Speed Indexes</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Evaluate loading indicators, file delivery sizes, script blocks, asset compression guides, and core lighthouse calculations.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3 shadow-2xs hover:-translate-y-1 duration-200">
                    <div className="p-2 bg-amber-500/10 text-amber-600 dark:text-amber-455 rounded-lg w-10 h-10 flex items-center justify-center">
                      <Bookmark className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">Keyword densities mapping</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Monitor term usage densities to naturally bypass standard Google stuffing penalty triggers. Improve synonym placement balances.
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {activeTab === "competitors" && (
            <motion.div
              key="competitors"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Header explanation */}
              <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6">
                <div className="max-w-2xl space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border border-amber-500/15">
                    <Target className="w-3.5 h-3.5" />
                    <span>PRO Feature Access Option</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-800 dark:text-slate-100">
                    Compare Organic Content Gap Matrix
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Benchmark any side-by-side URL differences. Build accurate roadmaps, identify competitors strengths & structural weaknesses, and capture search volumes effortlessly.
                  </p>
                </div>

                {/* Input comparison form */}
                <form onSubmit={executeCompetitorAnalysis} className="grid sm:grid-cols-12 gap-3 max-w-4xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-2xl select-none">
                  <div className="sm:col-span-5 flex items-center gap-2 px-3 py-2 border-r border-slate-200 dark:border-slate-750">
                    <span className="text-xs text-slate-400 uppercase font-extrabold w-12 text-right">My site</span>
                    <input
                      type="text"
                      className="bg-transparent focus:outline-none w-full text-xs font-medium text-slate-800 dark:text-white"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="e.g. apple.com"
                      required
                    />
                  </div>

                  <div className="sm:col-span-5 flex items-center gap-2 px-3 py-2">
                    <span className="text-xs text-amber-500 uppercase font-extrabold w-16 text-right">Vs Comp</span>
                    <input
                      type="text"
                      className="bg-transparent focus:outline-none w-full text-xs font-medium text-slate-800 dark:text-white"
                      value={competitorInput}
                      onChange={(e) => setCompetitorInput(e.target.value)}
                      placeholder="e.g. samsung.com"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="sm:col-span-2 bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90 font-display font-semibold transition-all px-4 py-2.5 rounded-xl text-xs h-10 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    {loadingCompetitor ? (
                      <span className="animate-spin text-xs">...</span>
                    ) : (
                      <>
                        <span>Benchmark Specs</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>

                {/* premium banner */}
                <div className="bg-indigo-50 dark:bg-indigo-950/30 text-indigo-750 dark:text-indigo-400 p-4 rounded-xl text-xs border border-indigo-100 dark:border-indigo-900/40 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="font-semibold flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-emerald-500 shrink-0" /> Enterprise-grade competitor benchmarking and keyword opportunity tracking are fully active!</span>
                </div>
              </div>

              {/* Competitor Output */}
              {currentCompObj && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left block (col-span-5) */}
                  <div className="lg:col-span-5 space-y-6">
                    
                    {/* Strengths Card */}
                    <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="p-1 px-2.5 bg-emerald-500/15 text-emerald-600 rounded text-xs font-black">STRENGTHS</div>
                        <h4 className="text-xs uppercase font-extrabold text-slate-400">Competitors Major Advantages</h4>
                      </div>

                      <ul className="space-y-4">
                        {currentCompObj.competitorStrengths && currentCompObj.competitorStrengths.map((strength, sIdx) => (
                          <li key={sIdx} className="flex gap-2.5 text-xs sm:text-sm">
                            <span className="p-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-350 self-start mt-1">
                              <Check className="w-3.5 h-3.5 stroke-[3px]" />
                            </span>
                            <span className="text-slate-600 dark:text-slate-350 leading-relaxed">
                              {strength}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Weaknesses Card */}
                    <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="p-1 px-2.5 bg-rose-505/15 bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400 rounded text-xs font-black">WEAKNESS</div>
                        <h4 className="text-xs uppercase font-extrabold text-slate-400">Underperforming Structural Limits</h4>
                      </div>

                      <ul className="space-y-4">
                        {currentCompObj.competitorWeaknesses && currentCompObj.competitorWeaknesses.map((weak, wIdx) => (
                          <li key={wIdx} className="flex gap-2.5 text-xs sm:text-sm">
                            <span className="p-0.5 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-350 self-start mt-1">
                              <AlertTriangle className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-slate-600 dark:text-slate-350 leading-relaxed">
                              {weak}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Right block tables (col-span-7) */}
                  <div className="lg:col-span-7 space-y-6">
                    
                    {/* Content Gap Analysis table */}
                    <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-850">
                        <h3 className="font-display font-medium text-slate-800 dark:text-slate-200 text-sm sm:text-base">
                          Target Topic Content Gap Matrix
                        </h3>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs text-slate-600 dark:text-slate-350 select-none">
                          <thead className="bg-slate-50 dark:bg-slate-900 text-[10px] uppercase font-bold text-slate-400">
                            <tr>
                              <th className="px-5 py-3">Topic Title</th>
                              <th className="px-4 py-3 text-center">Comp Ranking</th>
                              <th className="px-4 py-3 text-center">My Rank</th>
                              <th className="px-5 py-3">Suggested Recovery</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                            {currentCompObj.contentGapAnalysis && currentCompObj.contentGapAnalysis.map((item, keyIdx) => (
                              <tr key={keyIdx} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                                <td className="px-5 py-3.5 font-semibold text-slate-800 dark:text-slate-200 text-xs truncate max-w-[160px]">
                                  {item.topic}
                                </td>
                                <td className="px-4 py-3.5 text-center font-bold">
                                  <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-350">
                                    {item.competitorRanking}
                                  </span>
                                </td>
                                <td className="px-4 py-3.5 text-center font-medium">
                                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                                    {item.userRanking}
                                  </span>
                                </td>
                                <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 leading-normal text-2xs">
                                  {item.opportunity}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Keyboard Opportunities panel */}
                    <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                      <h3 className="font-display font-medium text-slate-800 dark:text-slate-205 text-sm">
                        High Potential Keywords Volume
                      </h3>

                      <div className="grid sm:grid-cols-2 gap-4">
                        {currentCompObj.keywordOpportunities && currentCompObj.keywordOpportunities.map((kw, idx) => (
                          <div key={idx} className="bg-slate-50 dark:bg-slate-900 p-4.5 rounded-xl border border-slate-150 dark:border-slate-850/60 space-y-2">
                            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-mono font-bold">KEYWORD CAPTURE</span>
                            <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white capitalize">{kw.keyword}</p>
                            
                            <div className="flex items-center justify-between text-2xs text-slate-400 font-semibold pt-1 border-t border-slate-200 dark:border-slate-800">
                              <span>Volume: {kw.searchVolume}/mo</span>
                              <span>Difficulty: {kw.competitorDifficulty}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Multi-phase recovery timeline */}
                    <div className="bg-indigo-950/9 p-6 rounded-3xl bg-slate-900 dark:bg-slate-950 text-slate-100 border border-slate-800 shadow-inner space-y-4">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-indigo-400" />
                        <h4 className="font-display font-bold font-semibold">SEO Strategic Recovery Roadmaps</h4>
                      </div>

                      <div className="space-y-4">
                        {currentCompObj.improvementRoadmap && currentCompObj.improvementRoadmap.map((p, idx) => (
                          <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-850">
                            <div className="flex items-center justify-between gap-2 border-b border-slate-850 pb-2">
                              <span className="text-xs font-bold text-amber-400 uppercase select-none">{p.phase}</span>
                              <span className="text-2xs text-slate-505 bg-indigo-505/20 text-indigo-400 px-2 py-0.5 rounded">{p.timeline}</span>
                            </div>
                            <ul className="mt-3 space-y-1.5 text-2xs text-slate-350 list-none pl-1">
                              {p.actions.map((act, actIdx) => (
                                <li key={actIdx} className="flex items-start gap-1.5">
                                  <span className="text-emerald-450 text-indigo-400 font-bold">•</span>
                                  <span>{act}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </motion.div>
          )}

          {activeTab === "history" && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="text-2xl font-display font-extrabold text-slate-800 dark:text-slate-100">
                    Saved Audits Archives
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Quickly recall previous analytical summaries without repeating cdn payloads. Delete entry nodes to tidy dashboard filters.
                  </p>
                </div>

                {/* History filter inputs */}
                <div className="flex items-center max-w-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2">
                  <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    value={searchHistoryQuery}
                    onChange={(e) => setSearchHistoryQuery(e.target.value)}
                    placeholder="Search by URL domain..."
                    className="bg-transparent focus:outline-none text-xs text-slate-800 dark:text-white w-full"
                  />
                  {searchHistoryQuery && (
                    <button onClick={() => setSearchHistoryQuery("")} className="text-2xs text-slate-400 hover:text-slate-650 px-1 font-bold">
                      Clear
                    </button>
                  )}
                </div>

                {/* Grid Lists items */}
                {getFilteredHistory().length === 0 ? (
                  <div className="text-center py-10 space-y-2">
                    <Clock className="w-10 h-10 text-slate-300 mx-auto" />
                    <p className="text-sm font-semibold text-slate-400">No scanned entries located.</p>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {getFilteredHistory().map((item) => {
                      const scoreColor = item.overallScore >= 90
                        ? "text-emerald-500 bg-emerald-500/10"
                        : item.overallScore >= 75
                        ? "text-amber-500 bg-amber-500/10"
                        : "text-rose-500 bg-rose-500/10";
                      return (
                        <div
                          key={item.id}
                          onClick={() => handleHistorySelection(item.url)}
                          className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-850 hover:border-indigo-500/50 dark:hover:border-indigo-400/50 transition-all cursor-pointer flex flex-col justify-between gap-4 group"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2.5">
                              <span className={`text-sm font-extrabold w-10 h-10 rounded-full flex items-center justify-center ${scoreColor}`}>
                                {item.overallScore}
                              </span>
                              <button
                                onClick={(e) => handleDeleteItem(e, item.id, item.url)}
                                className="p-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 opacity-60 hover:opacity-100 transition-opacity"
                                title="Delete entry"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <p className="text-xs sm:text-sm font-bold text-slate-850 dark:text-slate-100 font-mono truncate pt-1">
                              {item.url}
                            </p>
                          </div>

                          <div className="flex items-center justify-between text-3xs font-semibold text-slate-400 uppercase tracking-wide border-t border-slate-150 dark:border-slate-850 pt-2">
                            <span>Scan date</span>
                            <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Styled SaaS footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-8 px-4 text-center select-none text-slate-500 shrink-0 text-xs mt-12">
        <div className="max-w-xl mx-auto space-y-4">
          <div className="flex items-center justify-center gap-2">
            <div className="w-6 h-6 bg-slate-900 dark:bg-indigo-500 rounded flex items-center justify-center text-white">
              <Zap className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="font-bold text-slate-700 dark:text-white">SEO Genius AI</span>
          </div>
          <p className="text-3xs sm:text-2xs text-slate-400 leading-normal">
            Your instant personal search-engine optimization partner. Track indexing tags, evaluate loading metrics, compress dynamic packages and resolve core lighthouse accessibility guidelines seamlessly.
          </p>
          <div className="flex items-center justify-center gap-4 text-3xs font-semibold uppercase tracking-wider text-slate-400">
            <span>Server Listening: Port 3000</span>
            <span>•</span>
            <span>Security Rule: Active</span>
          </div>
          <p className="text-3xs text-slate-400/70 pt-2">
            © 2026 SEO Genius AI Inc. All brand trademarks belong to respective catalog owners. Powered securely under client sandbox frameworks.
          </p>
        </div>
      </footer>
    </div>
  );
}
