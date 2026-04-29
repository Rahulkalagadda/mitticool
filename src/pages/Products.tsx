import { Link, useSearchParams } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";
import { products, categories, type Category } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Search, X } from "lucide-react";

const capacityBuckets = ["All", "Under 1L", "1–3L", "3–8L", "8L+"] as const;

function inBucket(caps: string[], bucket: string) {
  if (bucket === "All") return true;
  const toL = (c: string) => (c.includes("ml") ? parseFloat(c) / 1000 : parseFloat(c));
  return caps.some((c) => {
    const v = toL(c);
    if (bucket === "Under 1L") return v < 1;
    if (bucket === "1–3L") return v >= 1 && v < 3;
    if (bucket === "3–8L") return v >= 3 && v < 8;
    if (bucket === "8L+") return v >= 8;
    return true;
  });
}

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "All";
  const capacity = searchParams.get("capacity") || "All";
  const q = searchParams.get("q") || "";

  const [query, setQuery] = useState(q);

  useEffect(() => {
    setQuery(q);
  }, [q]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (!inBucket(p.capacities, capacity)) return false;
      if (needle && !p.name.toLowerCase().includes(needle) && !p.tag.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [category, capacity, query]);

  // Generate categories from the imported data, plus "All"
  const cats: (Category | "All")[] = ["All", ...categories.map(c => c.name)];

  const updateSearch = (params: Record<string, string>) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(params).forEach(([key, value]) => {
      if (value === "All" || value === "") {
        newParams.delete(key);
      } else {
        newParams.set(key, value);
      }
    });
    setSearchParams(newParams);
  };

  return (
    <div>
      <section className="mx-auto max-w-7xl px-6 pt-4 pb-10 md:pt-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">The Collection</p>
        <h1 className="mt-2 font-serif text-5xl md:text-6xl text-balance">
          Every piece, hand-thrown.
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Filter by category or capacity to find the vessel that fits your home.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        {/* Filters */}
        <div className="sticky top-[64px] md:top-[72px] z-30 -mx-6 mb-10 border-y border-border bg-background/85 px-6 py-4 backdrop-blur-lg">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            {/* Category Scrollable List */}
            <div className="flex-1 overflow-x-auto scrollbar-hide md:overflow-visible">
              <div className="flex items-center gap-2 pb-2 md:pb-0 md:flex-wrap">
                {cats.map((c) => (
                  <button
                    key={c}
                    onClick={() => updateSearch({ category: c })}
                    className={`whitespace-nowrap rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${
                      category === c
                        ? "border-[var(--clay)] bg-[var(--clay)] text-[var(--cream)] shadow-md"
                        : "border-border bg-background text-muted-foreground hover:border-[var(--clay)] hover:text-[var(--clay)]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <select
                value={capacity}
                onChange={(e) => updateSearch({ capacity: e.target.value })}
                className="flex-1 md:flex-none rounded-full border border-border bg-background px-4 py-1.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-[var(--clay)]/30 min-w-[120px]"
              >
                {capacityBuckets.map((b) => (
                  <option key={b} value={b}>{b === "All" ? "All capacities" : b}</option>
                ))}
              </select>

              <div className="relative flex-1 md:flex-none">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    updateSearch({ q: e.target.value });
                  }}
                  className="w-full md:w-48 rounded-full border border-border bg-background pl-9 pr-9 py-1.5 text-sm outline-none focus:ring-2 focus:ring-[var(--clay)]/30"
                />
                {query && (
                  <button
                    onClick={() => {
                      setQuery("");
                      updateSearch({ q: "" });
                    }}
                    aria-label="Clear"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-2xl">Nothing here yet.</p>
            <p className="mt-2 text-sm text-muted-foreground">Try adjusting your filters.</p>
            <button
              onClick={() => {
                setQuery("");
                setSearchParams({});
              }}
              className="mt-5 inline-block text-sm underline underline-offset-4"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-12 pb-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
