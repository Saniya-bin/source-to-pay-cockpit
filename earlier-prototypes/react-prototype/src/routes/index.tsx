import { createFileRoute } from '@tanstack/react-router';
import { useState, useMemo, useEffect } from 'react';
import { Search, X, Activity, ShieldCheck, FileText, ChevronRight, Layers, TrendingUp, Briefcase, Zap } from 'lucide-react';
import { USE_CASES, type Category } from '../lib/data';

export const Route = createFileRoute('/')({
  component: Home,
});

const CATEGORIES: Category[] = [
  "Spend Analytics & Category Management",
  "Sourcing & Contracting",
  "Supplier Management",
];

const CATEGORY_ICONS = {
  "Spend Analytics & Category Management": <TrendingUp className="w-5 h-5 text-fuchsia-400" />,
  "Sourcing & Contracting": <FileText className="w-5 h-5 text-blue-400" />,
  "Supplier Management": <ShieldCheck className="w-5 h-5 text-emerald-400" />,
};

function Home() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [activeTab, setActiveTab] = useState<'explorer' | 'landscape'>('explorer');
  const [selectedCase, setSelectedCase] = useState<number | null>(null);

  const filteredCases = useMemo(() => {
    return USE_CASES.filter(uc => {
      const matchesSearch =
        uc.title.toLowerCase().includes(search.toLowerCase()) ||
        uc.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'All' || uc.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const selectedCaseData = USE_CASES.find(uc => uc.id === selectedCase);

  // Close the detail modal with Escape
  useEffect(() => {
    if (selectedCase === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelectedCase(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCase]);

  return (
    <div className="min-h-screen bg-[#0a0514] text-slate-200 font-sans selection:bg-fuchsia-500/30 flex">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-fuchsia-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 blur-[100px] rounded-full" />
      </div>

      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-black/20 backdrop-blur-xl flex flex-col z-10 shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-fuchsia-500 to-blue-500 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">GEP</span>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">AI Procurement Intel</p>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <button
            onClick={() => setActiveTab('explorer')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
              activeTab === 'explorer'
                ? 'bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Layers className="w-5 h-5" />
            Use Case Explorer
          </button>
          <button
            onClick={() => setActiveTab('landscape')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
              activeTab === 'landscape'
                ? 'bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Briefcase className="w-5 h-5" />
            StP Landscape
          </button>
        </nav>

        <div className="p-4 border-t border-white/10 text-xs text-slate-500">
          <p>Based on the GEP Report</p>
          <p className="mt-1">"101 Top AI Use Cases"</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 z-10">
        {/* Header */}
        <header className="h-24 border-b border-white/10 px-8 flex items-center justify-between bg-black/10 backdrop-blur-sm">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              {activeTab === 'explorer' ? 'AI Use Case Explorer' : 'Source-to-Pay Landscape'}
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              {activeTab === 'explorer'
                ? `Showing ${filteredCases.length} tested, proven, and emerging applications.`
                : 'Mapping AI capabilities across the end-to-end procurement lifecycle.'}
            </p>
          </div>

          {activeTab === 'explorer' && (
            <div className="relative w-72">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search use cases..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-full pl-11 pr-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50 transition-all"
              />
            </div>
          )}
        </header>

        <div className="p-8 flex-1 overflow-y-auto">
          {activeTab === 'explorer' ? (
            <>
              {/* Category Filters */}
              <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                <button
                  onClick={() => setActiveCategory('All')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    activeCategory === 'All'
                      ? 'bg-white text-black'
                      : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  All Categories
                </button>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
                      activeCategory === cat
                        ? 'bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30'
                        : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {CATEGORY_ICONS[cat]}
                    {cat}
                  </button>
                ))}
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCases.map(uc => (
                  <div
                    key={uc.id}
                    onClick={() => setSelectedCase(uc.id)}
                    className="group bg-white/[0.03] border border-white/10 rounded-2xl p-6 cursor-pointer hover:bg-white/[0.06] hover:border-fuchsia-500/30 transition-all duration-300 flex flex-col"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-2.5 bg-white/5 rounded-lg group-hover:bg-fuchsia-500/10 transition-colors">
                        {CATEGORY_ICONS[uc.category]}
                      </div>
                      <span className="text-xs font-mono text-slate-500">#{String(uc.id).padStart(2, '0')}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2 leading-tight group-hover:text-fuchsia-300 transition-colors">
                      {uc.title}
                    </h3>
                    <p className="text-sm text-slate-400 line-clamp-3 mb-4 flex-1">
                      {uc.description}
                    </p>
                    <div className="flex items-center text-sm font-medium text-fuchsia-400 mt-auto pt-4 border-t border-white/5">
                      View details <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
                {filteredCases.length === 0 && (
                  <div className="col-span-full py-20 text-center text-slate-500">
                    <Search className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No use cases found matching your criteria.</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            /* Landscape View */
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full min-h-[600px]">
              {[
                {
                  title: "Supplier Onboarding",
                  desc: "One front door for suppliers, proactive risk management, and seamless validation.",
                  cases: USE_CASES.filter(c => c.category === "Supplier Management")
                },
                {
                  title: "Sourcing & Contracting",
                  desc: "Secure deals, protect HNK, and accelerate sourcing cycles with AI-driven intelligence.",
                  cases: USE_CASES.filter(c => c.category === "Sourcing & Contracting")
                },
                {
                  title: "Purchase to Pay",
                  desc: "Enable purchasing for direct & indirect materials, consolidating spend and enforcing compliance.",
                  cases: USE_CASES.filter(c => [1, 2, 3, 6, 7, 10].includes(c.id))
                },
                {
                  title: "Reporting & Performance",
                  desc: "Drive actionable insights through spend analysis, benchmarking, and budget tracking.",
                  cases: USE_CASES.filter(c => [4, 5, 8, 9].includes(c.id))
                },
              ].map((pillar) => (
                <div key={pillar.title} className="bg-white/[0.02] border border-white/10 rounded-2xl p-5 flex flex-col relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500/50 to-blue-500/50" />
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-white mb-2">{pillar.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                  <div className="space-y-3 flex-1">
                    {pillar.cases.map(uc => (
                      <div
                        key={uc.id}
                        onClick={() => setSelectedCase(uc.id)}
                        className="bg-white/[0.04] border border-white/5 p-3 rounded-xl text-sm cursor-pointer hover:bg-white/10 hover:border-fuchsia-500/30 transition-all"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-slate-200">{uc.title}</span>
                          <span className="text-[10px] text-slate-500 font-mono">#{uc.id}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 line-clamp-2">{uc.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Detail Modal */}
      {selectedCaseData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedCase(null)}
          />
          <div className="relative w-full max-w-2xl bg-[#120a24] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-white/10 flex items-start justify-between bg-white/[0.02]">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20">
                    {selectedCaseData.category}
                  </span>
                  <span className="text-sm text-slate-500 font-mono">Use Case #{selectedCaseData.id}</span>
                </div>
                <h2 className="text-2xl font-bold text-white leading-tight">
                  {selectedCaseData.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedCase(null)}
                aria-label="Close"
                className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-8">
              <section>
                <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-fuchsia-400" /> Description
                </h4>
                <p className="text-slate-400 leading-relaxed">
                  {selectedCaseData.description}
                </p>
              </section>

              <section>
                <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" /> Business Value
                </h4>
                <ul className="space-y-3">
                  {selectedCaseData.businessValue.map((val, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-400 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span className="leading-relaxed">{val}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="p-4 border-t border-white/10 bg-white/[0.02] flex justify-end">
              <button
                onClick={() => setSelectedCase(null)}
                className="px-6 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-xl text-sm font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
