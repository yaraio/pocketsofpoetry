import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { type Poem } from "@shared/schema";
import { PaperPage, Flourish, FloralCorner } from "@/components/paper-page";
import { ThemeToggle } from "@/components/theme-toggle";
import { Feather } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: poems, isLoading } = useQuery<Poem[]>({
    queryKey: ["/api/poems"],
  });

  const collections = poems
    ? Array.from(new Set(poems.map((p) => p.collection).filter(Boolean)))
    : [];

  const ungrouped = poems?.filter((p) => !p.collection) || [];

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4 z-50">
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

              <h2
                className="text-center font-serif text-lg tracking-[0.25em] uppercase text-muted-foreground/70 mb-10"
                data-testid="text-contents-heading"
              >
                Contents
              </h2>

              {collections.map((collection, ci) => (
                <div key={collection} className="mb-8">
                  <h3 className="font-serif text-xs tracking-[0.3em] uppercase text-muted-foreground/50 mb-4 text-center">
                    {collection}
                  </h3>
                  <ul className="space-y-1" data-testid={`list-collection-${ci}`}>
                    {poems
                      ?.filter((p) => p.collection === collection)
                      .map((poem, i) => (
                        <PoemEntry key={poem.id} poem={poem} index={i} />
                      ))}
                  </ul>
                  {ci < collections.length - 1 || ungrouped.length > 0 ? (
                    <Flourish className="mt-6" />
                  ) : null}
                </div>
              ))}

              {ungrouped.length > 0 && (
                <ul className="space-y-1" data-testid="list-ungrouped">
                  {ungrouped.map((poem, i) => (
                    <PoemEntry key={poem.id} poem={poem} index={i} />
                  ))}
                </ul>
              )}

              {(!poems || poems.length === 0) && (
                <p className="text-center font-serif italic text-muted-foreground/60 py-8">
                  No poems yet. The page awaits its first words...
                </p>
              )}
            </PaperPage>
          </motion.div>
        )}

        <motion.nav
          className="mt-14 flex items-center justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          data-testid="nav-site-links"
        >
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
        </motion.nav>

        <motion.footer
          className="text-center mt-10 mb-8"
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

function PoemEntry({ poem, index }: { poem: Poem; index: number }) {
  return (
    <li>
      <Link
        href={`/poem/${poem.id}`}
        data-testid={`link-poem-${poem.id}`}
      >
        <span className="group flex items-baseline gap-3 py-2.5 px-4 rounded-sm cursor-pointer hover-elevate">
          <span className="text-xs text-muted-foreground/40 font-mono tabular-nums min-w-[1.5rem] text-right">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-handwriting text-lg text-foreground/85 flex-1" data-testid={`text-poem-title-${poem.id}`}>
            {poem.title}
          </span>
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
