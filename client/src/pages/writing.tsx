import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { type Writing } from "@shared/schema";
import { Flourish } from "@/components/paper-page";
import { ThemeToggle } from "@/components/theme-toggle";
import { BookReader } from "@/components/book-reader";
import { PaperPage, FloralCorner } from "@/components/paper-page";
import { Feather } from "lucide-react";
import { motion } from "framer-motion";

export default function WritingPage() {
  const { id } = useParams<{ id: string }>();

  const { data: writing, isLoading } = useQuery<Writing>({
    queryKey: ["/api/writings", id],
  });

  const { data: writings } = useQuery<Writing[]>({
    queryKey: ["/api/writings"],
  });

  const currentIndex = writings?.findIndex((w) => w.id === id) ?? -1;
  const prevWriting = currentIndex > 0 ? writings?.[currentIndex - 1] : null;
  const nextWriting =
    currentIndex >= 0 && currentIndex < (writings?.length ?? 0) - 1
      ? writings?.[currentIndex + 1]
      : null;

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 left-4 z-50">
        <Link href="/" data-testid="link-back-home">
          <span
            className="font-handwriting text-lg text-muted-foreground/50 cursor-pointer hover-elevate rounded-sm px-2 py-1"
            data-testid="text-corner-title"
          >
            pockets of poetry
          </span>
        </Link>
      </div>
      <div className="fixed top-4 right-4 z-50">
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
                  <div
                    key={i}
                    className="h-4 bg-foreground/5 rounded"
                    style={{ width: `${60 + Math.random() * 30}%` }}
                  />
                ))}
              </div>
            </div>
          </PaperPage>
        ) : writing ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="text-center mb-8">
              <h1
                className="font-handwriting text-3xl md:text-4xl tracking-wide text-foreground mb-2"
                data-testid="text-writing-page-title"
              >
                {writing.title}
              </h1>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                {writing.dateWritten && (
                  <span
                    className="text-xs text-muted-foreground/40 font-serif italic tracking-wide"
                    data-testid="text-writing-date"
                  >
                    {writing.dateWritten}
                  </span>
                )}
                <span
                  className="text-[10px] text-muted-foreground/30 font-serif tracking-[0.3em] uppercase"
                  data-testid="text-writing-type"
                >
                  {writing.type}
                </span>
              </div>

              {writing.epigraph && (
                <p
                  className="font-serif text-sm italic text-muted-foreground/50 mt-4 max-w-sm mx-auto"
                  data-testid="text-writing-epigraph"
                >
                  "{writing.epigraph}"
                </p>
              )}
            </div>

            <Flourish className="mb-8" />

            <BookReader content={writing.content} title={writing.title} />

            <nav
              className="mt-10 flex items-center justify-between gap-4"
              data-testid="nav-writing-navigation"
            >
              {prevWriting ? (
                <Link
                  href={`/writing/${prevWriting.id}`}
                  data-testid="link-prev-writing"
                >
                  <span className="flex flex-col items-start gap-0.5 cursor-pointer hover-elevate rounded-sm px-3 py-2">
                    <span
                      className="text-[10px] text-muted-foreground/40 font-serif italic tracking-wide"
                      data-testid="text-prev-writing-label"
                    >
                      previous
                    </span>
                    <span
                      className="font-handwriting text-sm text-muted-foreground/60"
                      data-testid="text-prev-writing-title"
                    >
                      {prevWriting.title}
                    </span>
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextWriting ? (
                <Link
                  href={`/writing/${nextWriting.id}`}
                  data-testid="link-next-writing"
                >
                  <span className="flex flex-col items-end gap-0.5 cursor-pointer hover-elevate rounded-sm px-3 py-2">
                    <span
                      className="text-[10px] text-muted-foreground/40 font-serif italic tracking-wide"
                      data-testid="text-next-writing-label"
                    >
                      next
                    </span>
                    <span
                      className="font-handwriting text-sm text-muted-foreground/60"
                      data-testid="text-next-writing-title"
                    >
                      {nextWriting.title}
                    </span>
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          </motion.div>
        ) : (
          <PaperPage className="p-10 md:p-16">
            <p
              className="text-center font-serif italic text-muted-foreground/60"
              data-testid="text-writing-not-found"
            >
              This piece seems to have wandered off...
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
