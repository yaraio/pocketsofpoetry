import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { type Writing } from "@shared/schema";
import { PaperPage, Flourish, FloralCorner } from "@/components/paper-page";
import { ThemeToggle } from "@/components/theme-toggle";
import { AmbientMusicToggle } from "@/components/ambient-music";
import { BookOpen, PenLine } from "lucide-react";
import { motion } from "framer-motion";

export default function WritingList() {
  const { data: writings, isLoading } = useQuery<Writing[]>({
    queryKey: ["/api/writings"],
  });

  const stories = writings?.filter((w) => w.type === "story") || [];
  const essays = writings?.filter((w) => w.type === "essay") || [];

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

      <div className="max-w-2xl mx-auto px-4 py-16 md:py-24">
        <motion.header
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex justify-center mb-6">
            <BookOpen className="w-8 h-8 text-muted-foreground/50" strokeWidth={1} />
          </div>
          <h1
            className="font-handwriting text-4xl md:text-5xl tracking-wide text-foreground mb-4"
            data-testid="text-writing-title"
          >
            longer things
          </h1>
          <p className="font-serif text-muted-foreground text-sm italic tracking-wide">
            stories & essays, told at their own pace
          </p>
          <Flourish className="mt-8" />
        </motion.header>

        {isLoading ? (
          <PaperPage className="p-12 md:p-16">
            <div className="space-y-6">
              {[...Array(3)].map((_, i) => (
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

              {essays.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-serif text-xs tracking-[0.3em] uppercase text-muted-foreground/50 mb-4 text-center">
                    essays
                  </h3>
                  <ul className="space-y-1" data-testid="list-essays">
                    {essays.map((writing, i) => (
                      <WritingEntry key={writing.id} writing={writing} index={i} />
                    ))}
                  </ul>
                  <Flourish className="mt-6" />
                </div>
              )}

              {stories.length > 0 && (
                <div>
                  <h3 className="font-serif text-xs tracking-[0.3em] uppercase text-muted-foreground/50 mb-4 text-center">
                    stories
                  </h3>
                  <ul className="space-y-1" data-testid="list-stories">
                    {stories.map((writing, i) => (
                      <WritingEntry key={writing.id} writing={writing} index={i} />
                    ))}
                  </ul>
                </div>
              )}

              {stories.length === 0 && (
                <div>
                  <h3 className="font-serif text-xs tracking-[0.3em] uppercase text-muted-foreground/50 mb-4 text-center">
                    stories
                  </h3>
                  <div className="flex items-center justify-center gap-2 py-4">
                    <PenLine className="w-3.5 h-3.5 text-muted-foreground/25" strokeWidth={1.5} />
                    <p className="font-serif text-xs italic text-muted-foreground/30 tracking-wide">
                      in progress — something is being written
                    </p>
                  </div>
                </div>
              )}

              {(!writings || writings.length === 0) && (
                <p className="text-center font-serif italic text-muted-foreground/60 py-8" data-testid="text-no-writings">
                  No stories or essays yet. The pages await...
                </p>
              )}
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

function WritingEntry({ writing, index }: { writing: Writing; index: number }) {
  return (
    <li>
      <Link
        href={`/writing/${writing.id}`}
        data-testid={`link-writing-${writing.id}`}
      >
        <span className="group flex items-baseline gap-3 py-2.5 px-4 rounded-sm cursor-pointer hover-elevate">
          <span className="text-xs text-muted-foreground/40 font-mono tabular-nums min-w-[1.5rem] text-right">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-handwriting text-lg text-foreground/85 flex-1" data-testid={`text-writing-title-${writing.id}`}>
            {writing.title}
          </span>
          {writing.dateWritten && (
            <span className="text-[10px] text-muted-foreground/35 font-serif italic tracking-wide hidden sm:inline">
              {writing.dateWritten}
            </span>
          )}
        </span>
      </Link>
    </li>
  );
}
