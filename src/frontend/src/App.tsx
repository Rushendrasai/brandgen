import { AnimatePresence } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import AdBanner from "./components/AdBanner";
import Layout from "./components/Layout";
import NameCard from "./components/NameCard";
import Toast from "./components/Toast";

import {
  CATEGORY_KEYS,
  NAMING_CONFIG,
  generateNames,
} from "./lib/namingEngine";
import type { CategoryKey } from "./lib/namingEngine";

const AD_TOP_IMAGE = "https://adsection.tigoy.com/001.png";
const AD_TOP_LINK = "https://adsection.tigoy.com/ad001.html";
const AD_BOTTOM_IMAGE = "https://adsection.tigoy.com/002.png";
const AD_BOTTOM_LINK = "https://adsection.tigoy.com/ad002.html";

const STORAGE_KEY = "brandgen_favs";

type FilterType = "all" | "short" | "long";

export default function App() {
  const [keyword1, setKeyword1] = useState("");
  const [keyword2, setKeyword2] = useState("");
  const [category, setCategory] = useState<CategoryKey>("tech");
  const [names, setNames] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as string[];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState<FilterType>("all");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Persist favorites
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const showToast = useCallback((msg: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(msg);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 2500);
  }, []);

  const runGenerate = useCallback(
    (kw1: string, kw2: string, cat: CategoryKey) => {
      const keywords = [kw1, kw2].filter((k) => k.trim() !== "");
      if (!keywords.length) {
        setNames([]);
        return;
      }
      const results = generateNames(keywords, cat);
      setNames(results);
    },
    [],
  );

  // Auto-generate on keyword/category change with 800ms debounce
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      runGenerate(keyword1, keyword2, category);
    }, 800);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [keyword1, keyword2, category, runGenerate]);

  const handleGenerate = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    runGenerate(keyword1, keyword2, category);
  };

  const handleKeyEnter = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleGenerate();
  };

  const toggleFavorite = (name: string) => {
    setFavorites((prev) =>
      prev.includes(name) ? prev.filter((f) => f !== name) : [...prev, name],
    );
  };

  const removeFavorite = (name: string) => {
    setFavorites((prev) => prev.filter((f) => f !== name));
  };

  const copyName = async (name: string) => {
    try {
      await navigator.clipboard.writeText(name);
      showToast(`Copied "${name}"!`);
    } catch {
      showToast("Copy failed");
    }
  };

  const copyAll = async () => {
    if (!favorites.length) return;
    try {
      await navigator.clipboard.writeText(favorites.join("\n"));
      showToast("All names copied!");
    } catch {
      showToast("Copy failed");
    }
  };

  const exportList = () => {
    if (!favorites.length) return;
    const text = favorites.join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const anchor = document.createElement("a");
    anchor.download = "business-names.txt";
    anchor.href = URL.createObjectURL(blob);
    anchor.click();
    URL.revokeObjectURL(anchor.href);
  };

  const filteredNames = names.filter((n) => {
    if (filter === "short") return n.length <= 8;
    if (filter === "long") return n.length > 8;
    return true;
  });

  const filterButtons: { key: FilterType; label: string }[] = [
    { key: "all", label: "All" },
    { key: "short", label: "Short (≤8)" },
    { key: "long", label: "Long (>8)" },
  ];

  const handleSidebarBackdropKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") setSidebarOpen(false);
  };

  return (
    <Layout
      favCount={favorites.length}
      onToggleFavorites={() => setSidebarOpen((o) => !o)}
    >
      {/* Top Ad Banner */}
      <AdBanner
        imageUrl={AD_TOP_IMAGE}
        linkUrl={AD_TOP_LINK}
        alt="Top Advertisement"
        width={960}
        height={200}
      />

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-6 text-center">
        <h1 className="text-4xl sm:text-5xl font-black text-foreground tracking-tight mb-3 font-display">
          Brainstorm your brand.
        </h1>
        <p className="text-muted-foreground text-lg">
          Enter a keyword and select your industry to generate unique business
          names instantly.
        </p>
      </section>

      {/* Form */}
      <section
        className="max-w-4xl mx-auto px-4 sm:px-6 pb-6"
        data-ocid="generator.section"
      >
        <div className="bg-card border border-border rounded-3xl shadow-lifted p-2 flex flex-col md:flex-row gap-2">
          <input
            type="text"
            value={keyword1}
            onChange={(e) => setKeyword1(e.target.value)}
            onKeyDown={handleKeyEnter}
            placeholder="e.g. Flare, Nexus, Bloom"
            className="flex-grow px-5 py-3.5 rounded-2xl outline-none text-base font-semibold bg-background placeholder:text-muted-foreground text-foreground border border-transparent focus:border-primary/30 transition-colors duration-200 font-display min-w-0"
            aria-label="Primary keyword"
            data-ocid="generator.keyword1.input"
          />
          <input
            type="text"
            value={keyword2}
            onChange={(e) => setKeyword2(e.target.value)}
            onKeyDown={handleKeyEnter}
            placeholder="e.g. Cloud, Green (optional)"
            className="flex-grow px-5 py-3.5 rounded-2xl outline-none text-base font-semibold bg-background placeholder:text-muted-foreground text-foreground border border-transparent focus:border-primary/30 transition-colors duration-200 font-display min-w-0"
            aria-label="Secondary keyword (optional)"
            data-ocid="generator.keyword2.input"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryKey)}
            className="px-4 py-3.5 rounded-2xl bg-muted font-bold text-foreground outline-none cursor-pointer border border-transparent focus:border-primary/30 transition-colors duration-200 font-display"
            aria-label="Industry category"
            data-ocid="generator.category.select"
          >
            {CATEGORY_KEYS.map((key) => (
              <option key={key} value={key}>
                {NAMING_CONFIG[key].label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleGenerate}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3.5 rounded-2xl font-bold transition-smooth active:scale-95 whitespace-nowrap flex-shrink-0 font-display"
            data-ocid="generator.generate.button"
          >
            Generate
          </button>
        </div>
      </section>

      {/* Filter */}
      {names.length > 0 && (
        <section
          className="max-w-4xl mx-auto px-4 sm:px-6 pb-4 flex items-center gap-2"
          data-ocid="filter.section"
        >
          <span className="text-sm text-muted-foreground font-medium mr-1">
            Filter:
          </span>
          {filterButtons.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`text-sm font-semibold px-4 py-1.5 rounded-full transition-colors duration-200 ${
                filter === key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"
              }`}
              data-ocid={`filter.${key}.tab`}
              aria-pressed={filter === key}
            >
              {label}
            </button>
          ))}
        </section>
      )}

      {/* Results Grid */}
      <section
        className="max-w-4xl mx-auto px-4 sm:px-6 pb-8"
        data-ocid="results.section"
      >
        {filteredNames.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground italic text-base"
            data-ocid="results.empty_state"
          >
            {names.length === 0
              ? "Your ideas will appear here..."
              : "No names match this filter — try a different one."}
          </div>
        ) : (
          <div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            data-ocid="results.list"
          >
            <AnimatePresence>
              {filteredNames.map((name, index) => (
                <NameCard
                  key={name}
                  name={name}
                  category={NAMING_CONFIG[category].label}
                  index={index}
                  isFavorited={favorites.includes(name)}
                  onToggleFavorite={() => toggleFavorite(name)}
                  onCopy={() => copyName(name)}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* Bottom Ad Banner */}
      <AdBanner
        imageUrl={AD_BOTTOM_IMAGE}
        linkUrl={AD_BOTTOM_LINK}
        alt="Bottom Advertisement"
        width={960}
        height={200}
      />

      {/* Favorites Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 z-40 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={handleSidebarBackdropKey}
          aria-hidden="true"
          data-ocid="favorites.backdrop"
          role="presentation"
        />
      )}

      {/* Favorites Sidebar */}
      <aside
        className={`fixed inset-y-0 right-0 w-80 bg-card border-l border-border shadow-lifted z-50 flex flex-col transition-smooth ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Saved names shortlist"
        aria-hidden={!sidebarOpen}
        data-ocid="favorites.panel"
      >
        {/* Sidebar Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-border flex-shrink-0">
          <h2 className="text-lg font-bold text-foreground font-display">
            Shortlist
          </h2>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-muted-foreground hover:text-foreground text-xl leading-none p-1 rounded-lg hover:bg-muted transition-colors duration-200"
            aria-label="Close favorites panel"
            data-ocid="favorites.close_button"
          >
            ✕
          </button>
        </div>

        {/* Sidebar List */}
        <div
          className="flex-1 overflow-y-auto px-6 py-4 space-y-2"
          data-ocid="favorites.list"
        >
          {favorites.length === 0 ? (
            <p
              className="text-center text-muted-foreground italic text-sm pt-8"
              data-ocid="favorites.empty_state"
            >
              No saved names yet. Click the heart icon on any name card.
            </p>
          ) : (
            favorites.map((name, index) => (
              <div
                key={name}
                className="flex justify-between items-center bg-muted/50 px-4 py-3 rounded-xl border border-border group"
                data-ocid={`favorites.item.${index + 1}`}
              >
                <button
                  type="button"
                  onClick={() => copyName(name)}
                  className="font-bold text-foreground text-sm text-left truncate flex-1 min-w-0 hover:text-primary transition-colors duration-200 font-display"
                  aria-label={`Copy ${name}`}
                  data-ocid={`favorites.copy.${index + 1}`}
                >
                  {name}
                </button>
                <button
                  type="button"
                  onClick={() => removeFavorite(name)}
                  className="text-muted-foreground hover:text-destructive transition-colors duration-200 ml-2 flex-shrink-0 p-1 rounded"
                  aria-label={`Remove ${name} from favorites`}
                  data-ocid={`favorites.delete_button.${index + 1}`}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {/* Sidebar Actions */}
        <div className="flex-shrink-0 px-6 py-5 border-t border-border space-y-3">
          <button
            type="button"
            onClick={copyAll}
            disabled={favorites.length === 0}
            className="w-full bg-muted hover:bg-muted/80 text-foreground font-bold py-2.5 rounded-xl transition-colors duration-200 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
            data-ocid="favorites.copy_all.button"
          >
            Copy All
          </button>
          <button
            type="button"
            onClick={exportList}
            disabled={favorites.length === 0}
            className="w-full bg-foreground hover:bg-foreground/90 text-background font-bold py-2.5 rounded-xl transition-colors duration-200 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
            data-ocid="favorites.export.button"
          >
            Export List (.txt)
          </button>
        </div>
      </aside>

      {/* Toast */}
      <Toast message={toastMessage} />
    </Layout>
  );
}
