import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { useState, useMemo } from "react";
import { type Poem } from "@shared/schema";
import { PaperPage, Flourish, FloralCorner } from "@/components/paper-page";
import { ThemeToggle } from "@/components/theme-toggle";
import { AmbientMusicToggle } from "@/components/ambient-music";
import { useFavorites } from "@/hooks/useFavorites";
import { Feather, Shuffle, Search, X, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);
  const { favorites, isFavorite } = useFavorites();

  const { data: poems, isLoading } = useQuery<Poem[]>({
    queryKey: ["/api/poems"],
  });

  const handleRandom = () => {
    if (!poems || poems.length === 0) return;
    const random = poems[Math.floor(Math.random() * poems.length)];
    navigate(`/poem/${random.id}`);
  };

  const filtered = useMemo(() => {
    if (!poems) return [];
    let list = poems;
    if (showFavorites) list = list.filter((p) => isFavorite(p.id));
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.collection?.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q)
      );
    }
    return list;
  }, [poems, searchQuery, showFavorites, favorites]);

  const collections = useMemo(
    () => Array.from(new Set(filtered.map((p) => p.collection).filter(Boolean))),
    [filtered]
  );
  const ungrouped = filtered.filter((p) => !p.collection);

  const isFiltering = searchQuery.trim() || showFavorites;

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        <AmbientMusicToggle />
        <ThemeToggle />
      </div>

      <div className="max-w-2xl mx-auto px-4 py-16 md:py-24">
        <motion.header
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex justify-center mb-6">
            <Feather className="w-8 h-8 text-muted-foreground/50" strokeWidth={1} />
          </div>
          <h1
            className="font-handwriting text-5xl md:text-6xl tracking-wide text-foreground mb-4"
            data-testid="text-site-title"
          >
            pockets of poetry
          </h1>
          <p className="font-serif text-muted-foreground text-sm italic tracking-wide">
            whimsy and words, straight from the heart
          </p>

          <div className="mt-6 flex items-center justify-center gap-6" data-testid="nav-site-links">
            <Link href="/writing" data-testid="link-writing">
              <span className="font-serif text-xs italic text-muted-foreground/40 tracking-wide cursor-pointer hover-elevate rounded-sm px-2 py-1">
                stories & essays
              </span>
            </Link>
            <span className="text-muted-foreground/20 text-xs">·</span>
            <Link href="/about" data-testid="link-about">
              <span className="font-serif text-xs italic text-muted-foreground/40 tracking-wide cursor-pointer hover-elevate rounded-sm px-2 py-1">
                about the author
              </span>
            </Link>
            <span className="text-muted-foreground/20 text-xs">·</span>
            <Link href="/guestbook">
              <span className="font-serif text-xs italic text-muted-foreground/40 tracking-wide cursor-pointer hover-elevate rounded-sm px-2 py-1">
                guest book
              </span>
            </Link>
          </div>

          {/* Controls: search, random, favorites */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground/30" />
              <input
                type="text"
                placeholder="search poems..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-7 pr-7 py-1.5 text-xs font-serif italic bg-transparent border border-border/50 rounded-sm text-foreground/70 placeholder:text-muted-foreground/30 focus:outline-none focus:border-border w-40 transition-all focus:w-52"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2">
                  <X className="w-3 h-3 text-muted-foreground/40" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFavorites((v) => !v)}
              title="Show favorites"
              className={`w-7 h-7 flex items-center justify-center rounded-sm hover-elevate transition-colors ${showFavorites ? "text-rose-400" : "text-muted-foreground/30 hover:text-muted-foreground/60"}`}
            >
              <Heart className="w-3.5 h-3.5" fill={showFavorites ? "currentColor" : "none"} />
            </button>
            <button
              onClick={handleRandom}
              title="Random poem"
              className="w-7 h-7 flex items-center justify-center rounded-sm hover-elevate text-muted-foreground/30 hover:text-muted-foreground/60 transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" />
            </button>
          </div>

          <Flourish className="mt-8" />
        </motion.header>

        {isLoading ? (
          <PaperPage className="p-12 md:p-16">
            <div className="space-y-6">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-5 bg-foreground/5 rounded w-2/3 mx-auto" />
                </div>
              ))}
            </div>
          </PaperPage>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <PaperPage className="p-10 md:p-16 relative">
              <FloralCorner position="top-left" />
              <FloralCorner position="top-right" />
              <FloralCorner position="bottom-left" />
              <FloralCorner position="bottom-right" />

              <h2 className="text-center font-serif text-lg tracking-[0.25em] uppercase text-muted-foreground/70 mb-10" data-testid="text-contents-heading">
                {showFavorites ? "favourites" : isFiltering ? "results" : "Contents"}
              </h2>

              <AnimatePresence mode="wait">
                {filtered.length === 0 ? (
                  <motion.p
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center font-serif italic text-muted-foreground/50 py-8 text-sm"
                  >
                    {showFavorites ? "no favourites yet — heart a poem to save it here." : "no poems match your search..."}
                  </motion.p>
                ) : (
                  <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    {!isFiltering ? (
                      <>
                        {collections.map((collection, ci) => (
                          <div key={collection} className="mb-8">
                            <h3 className="font-serif text-xs tracking-[0.3em] uppercase text-muted-foreground/50 mb-4 text-center">
                              {collection}
                            </h3>
                            <ul className="space-y-1" data-testid={`list-collection-${ci}`}>
                              {filtered.filter((p) => p.collection === collection).map((poem, i) => (
                                <PoemEntry key={poem.id} poem={poem} index={i} isFav={isFavorite(poem.id)} />
                              ))}
                            </ul>
                            {ci < collections.length - 1 || ungrouped.length > 0 ? <Flourish className="mt-6" /> : null}
                          </div>
                        ))}
                        {ungrouped.length > 0 && (
                          <ul className="space-y-1" data-testid="list-ungrouped">
                            {ungrouped.map((poem, i) => (
                              <PoemEntry key={poem.id} poem={poem} index={i} isFav={isFavorite(poem.id)} />
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <ul className="space-y-1">
                        {filtered.map((poem, i) => (
                          <PoemEntry key={poem.id} poem={poem} index={i} isFav={isFavorite(poem.id)} />
                        ))}
                      </ul>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </PaperPage>
          </motion.div>
        )}

        <motion.footer
          className="text-center mt-16 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Flourish className="mb-4" />
          <p className="text-xs text-muted-foreground/40 font-serif italic tracking-wide">
            written with ink & emotion | © 2026
          </p>
        </motion.footer>
      </div>
    </div>
  );
}

function PoemEntry({ poem, index, isFav }: { poem: Poem; index: number; isFav: boolean }) {
  return (
    <li>
      <Link href={`/poem/${poem.id}`} data-testid={`link-poem-${poem.id}`}>
        <span className="group flex items-baseline gap-3 py-2.5 px-4 rounded-sm cursor-pointer hover-elevate">
          <span className="text-xs text-muted-foreground/40 font-mono tabular-nums min-w-[1.5rem] text-right">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-handwriting text-lg text-foreground/85 flex-1" data-testid={`text-poem-title-${poem.id}`}>
            {poem.title}
          </span>
          {isFav && <Heart className="w-2.5 h-2.5 text-rose-300/60 fill-rose-300/60 shrink-0" />}
          {poem.dateWritten && (
            <span className="text-[10px] text-muted-foreground/35 font-serif italic tracking-wide hidden sm:inline">
              {poem.dateWritten}
            </span>
          )}
        </span>
      </Link>
    </li>
  );
}
