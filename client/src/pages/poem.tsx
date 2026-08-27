import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { type Poem } from "@shared/schema";
import { PaperPage, Flourish, FloralCorner } from "@/components/paper-page";
import { ThemeToggle } from "@/components/theme-toggle";
import { AmbientMusicToggle } from "@/components/ambient-music";
import { useFavorites } from "@/hooks/useFavorites";
import { Feather, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function PoemPage() {
  const { id } = useParams<{ id: string }>();
  const { toggle, isFavorite } = useFavorites();

  const { data: poem, isLoading } = useQuery<Poem>({
    queryKey: ["/api/poems", id],
  });

  const { data: poems } = useQuery<Poem[]>({
    queryKey: ["/api/poems"],
  });

  const currentIndex = poems?.findIndex((p) => p.id === id) ?? -1;
  const prevPoem = currentIndex > 0 ? poems?.[currentIndex - 1] : null;
  const nextPoem = currentIndex >= 0 && currentIndex < (poems?.length ?? 0) - 1
    ? poems?.[currentIndex + 1]
    : null;

  const fav = poem ? isFavorite(poem.id) : false;

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 left-4 z-50">
        <Link href="/" data-testid="link-back-home">
          <span className="font-handwriting text-lg text-muted-foreground/50 cursor-pointer hover-elevate rounded-sm px-2 py-1" data-testid="text-corner-title">
            pockets of poetry
          </span>
        </Link>
      </div>
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        <AmbientMusicToggle />
        <ThemeToggle />
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12 md:py-20">
        {isLoading ? (
          <PaperPage className="p-10 md:p-16">
            <div className="space-y-4 animate-pulse">
              <div className="h-8 bg-foreground/5 rounded w-1/2 mx-auto" />
              <div className="h-px bg-foreground/5 my-6" />
              <div className="space-y-3">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="h-4 bg-foreground/5 rounded" style={{ width: `${60 + Math.random() * 30}%` }} />
                ))}
              </div>
            </div>
          </PaperPage>
        ) : poem ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <PaperPage className="p-10 md:p-16 lg:p-20 relative">
              <FloralCorner position="top-left" />
              <FloralCorner position="top-right" />
              <FloralCorner position="bottom-left" />
              <FloralCorner position="bottom-right" />

              {/* Favourite button */}
              <button
                onClick={() => toggle(poem.id)}
                title={fav ? "Remove from favourites" : "Add to favourites"}
                className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-sm hover-elevate transition-colors"
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${fav ? "text-rose-400 fill-rose-400" : "text-muted-foreground/20 hover:text-rose-300"}`}
                />
              </button>

              <div className="text-center mb-10">
                <h1 className="font-handwriting text-3xl md:text-4xl tracking-wide text-foreground mb-3" data-testid="text-poem-title">
                  {poem.title}
                </h1>
                {poem.dateWritten && (
                  <p className="text-xs text-muted-foreground/40 font-serif italic tracking-wide" data-testid="text-poem-date">
                    {poem.dateWritten}
                  </p>
                )}
                {poem.collection && (
                  <p className="text-[10px] text-muted-foreground/30 font-serif tracking-[0.3em] uppercase mt-1" data-testid="text-poem-collection">
                    from {poem.collection}
                  </p>
                )}
              </div>

              {poem.epigraph && (
                <div className="mb-10 text-center" data-testid="text-poem-epigraph">
                  <p className="font-serif text-sm italic text-muted-foreground/60 max-w-sm mx-auto leading-relaxed">
                    "{poem.epigraph}"
                  </p>
                </div>
              )}

              <Flourish className="mb-10" />

              <div className="poem-lines" data-testid="text-poem-content">
                {renderPoemContent(poem.content)}
              </div>

              <Flourish className="mt-12" />

              <div className="mt-10 flex justify-center">
                <Feather className="w-5 h-5 text-muted-foreground/20" strokeWidth={1} />
              </div>
            </PaperPage>

            <nav className="mt-10 flex items-center justify-between gap-4" data-testid="nav-poem-navigation">
              {prevPoem ? (
                <Link href={`/poem/${prevPoem.id}`} data-testid="link-prev-poem">
                  <span className="flex flex-col items-start gap-0.5 cursor-pointer hover-elevate rounded-sm px-3 py-2">
                    <span className="text-[10px] text-muted-foreground/40 font-serif italic tracking-wide">previous</span>
                    <span className="font-handwriting text-sm text-muted-foreground/60">{prevPoem.title}</span>
                  </span>
                </Link>
              ) : <div />}
              {nextPoem ? (
                <Link href={`/poem/${nextPoem.id}`} data-testid="link-next-poem">
                  <span className="flex flex-col items-end gap-0.5 cursor-pointer hover-elevate rounded-sm px-3 py-2">
                    <span className="text-[10px] text-muted-foreground/40 font-serif italic tracking-wide">next</span>
                    <span className="font-handwriting text-sm text-muted-foreground/60">{nextPoem.title}</span>
                  </span>
                </Link>
              ) : <div />}
            </nav>
          </motion.div>
        ) : (
          <PaperPage className="p-10 md:p-16">
            <p className="text-center font-serif italic text-muted-foreground/60">
              This poem seems to have wandered off...
            </p>
          </PaperPage>
        )}

        <motion.footer
          className="text-center mt-16 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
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

function renderPoemContent(content: string) {
  const stanzas = content.split(/\n\s*\n/);
  return (
    <div className="space-y-8">
      {stanzas.map((stanza, si) => (
        <div key={si} className="space-y-0">
          {stanza.split("\n").map((line, li) => (
            <p key={li} className="font-handwriting text-base md:text-lg leading-[1.85em] text-foreground/80 min-h-[1.85em]">
              {line.trim() || "\u00A0"}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
