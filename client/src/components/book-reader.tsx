import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Decode the MP3 into a raw AudioBuffer once at startup.
// Replaying a buffer via Web Audio API is completely instantaneous —
// no file I/O, no decode delay, no cloning overhead.
let _ctx: AudioContext | null = null;
let _buffer: AudioBuffer | null = null;

function getCtx(): AudioContext {
  if (!_ctx) _ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  return _ctx;
}

// Decode once at module load — file is now ~13KB so this is near-instant
if (typeof window !== "undefined") {
  fetch("/page-turn.mp3")
    .then((r) => r.arrayBuffer())
    .then((ab) => getCtx().decodeAudioData(ab))
    .then((buf) => { _buffer = buf; })
    .catch(() => {});
}

function playPageTurnSound() {
  try {
    const ctx = getCtx();
    if (ctx.state === "suspended") ctx.resume();
    if (!_buffer) return;
    const src = ctx.createBufferSource();
    src.buffer = _buffer;
    src.connect(ctx.destination);
    src.start(ctx.currentTime); // schedule at exact current time, no queuing delay
  } catch (_) {}
}

interface BookReaderProps {
  content: string;
  title: string;
}

function splitIntoPages(content: string, charsPerPage: number): string[] {
  const paragraphs = content.split(/\n\s*\n/);
  const pages: string[] = [];
  let current = "";

  for (const paragraph of paragraphs) {
    const candidate = current ? current + "\n\n" + paragraph : paragraph;
    if (candidate.length > charsPerPage && current) {
      pages.push(current.trim());
      current = paragraph;
    } else {
      current = candidate;
    }
  }

  if (current.trim()) {
    pages.push(current.trim());
  }

  return pages.length > 0 ? pages : [""];
}

export function BookReader({ content, title }: BookReaderProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [leftCurl, setLeftCurl] = useState(false);
  const [rightCurl, setRightCurl] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const pages = splitIntoPages(content, 1200);
  const totalPages = pages.length;

  const goNext = useCallback(() => {
    if (currentPage < totalPages - 1) {
      playPageTurnSound();
      setDirection(1);
      setCurrentPage((p) => p + 1);
    }
  }, [currentPage, totalPages]);

  const goPrev = useCallback(() => {
    if (currentPage > 0) {
      playPageTurnSound();
      setDirection(-1);
      setCurrentPage((p) => p - 1);
    }
  }, [currentPage]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev]);

  const pageVariants = {
    enter: (dir: number) => ({
      rotateY: dir > 0 ? 8 : -8,
      opacity: 0,
      scale: 0.97,
      x: dir > 0 ? 40 : -40,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      rotateY: dir > 0 ? -8 : 8,
      opacity: 0,
      scale: 0.97,
      x: dir > 0 ? -40 : 40,
    }),
  };

  return (
    <div className="relative" ref={containerRef} style={{ perspective: "1200px" }}>
      <div className="paper-texture paper-shadow rounded-sm relative min-h-[500px] md:min-h-[600px]">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentPage}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: 0.45,
              ease: [0.4, 0, 0.2, 1],
              rotateY: { duration: 0.5 },
            }}
            className="p-8 md:p-14 lg:p-16"
            style={{ transformStyle: "preserve-3d" }}
          >
            {currentPage === 0 && (
              <h2 className="font-handwriting text-xl md:text-2xl text-foreground/40 text-center mb-8" data-testid="text-book-title">
                {title}
              </h2>
            )}

            <div className="font-handwriting text-sm md:text-base leading-[1.9] text-foreground/80 space-y-5" data-testid="text-book-content">
              {pages[currentPage].split(/\n\s*\n/).map((para, i) => (
                <p key={i} className="indent-8 first:indent-0">
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {currentPage > 0 && (
          <div
            className="absolute bottom-0 left-0 w-20 h-20 cursor-pointer z-20"
            onMouseEnter={() => setLeftCurl(true)}
            onMouseLeave={() => setLeftCurl(false)}
            onClick={goPrev}
            data-testid="button-page-prev"
          >
            <svg
              className={`absolute bottom-0 left-0 w-20 h-20 transition-all duration-300 ease-out ${leftCurl ? "opacity-100" : "opacity-0"}`}
              viewBox="0 0 80 80"
              fill="none"
            >
              <defs>
                <linearGradient id="curlGradLeft" x1="0" y1="1" x2="0.5" y2="0.5">
                  <stop offset="0%" stopColor="hsl(35 20% 85%)" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="hsl(35 20% 90%)" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="shadowLeft" x1="0.3" y1="0.7" x2="0.7" y2="0.3">
                  <stop offset="0%" stopColor="black" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="black" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d={leftCurl
                  ? "M0 80 Q0 50 20 35 Q35 25 50 30 Q35 45 30 65 Q25 75 0 80Z"
                  : "M0 80 Q0 75 5 72 Q8 70 10 72 Q5 76 0 80Z"
                }
                fill="url(#curlGradLeft)"
                className="transition-all duration-300"
              />
              <path
                d={leftCurl
                  ? "M0 80 Q0 50 20 35 Q35 25 50 30 Q35 45 30 65 Q25 75 0 80Z"
                  : "M0 80 Q0 75 5 72 Q8 70 10 72 Q5 76 0 80Z"
                }
                fill="url(#shadowLeft)"
                className="transition-all duration-300"
              />
            </svg>
            {leftCurl && (
              <span className="absolute bottom-3 left-3 text-[10px] text-muted-foreground/40 font-serif italic">
                prev
              </span>
            )}
          </div>
        )}

        {currentPage < totalPages - 1 && (
          <div
            className="absolute bottom-0 right-0 w-20 h-20 cursor-pointer z-20"
            onMouseEnter={() => setRightCurl(true)}
            onMouseLeave={() => setRightCurl(false)}
            onClick={goNext}
            data-testid="button-page-next"
          >
            <svg
              className={`absolute bottom-0 right-0 w-20 h-20 transition-all duration-300 ease-out ${rightCurl ? "opacity-100" : "opacity-0"}`}
              viewBox="0 0 80 80"
              fill="none"
            >
              <defs>
                <linearGradient id="curlGradRight" x1="1" y1="1" x2="0.5" y2="0.5">
                  <stop offset="0%" stopColor="hsl(35 20% 85%)" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="hsl(35 20% 90%)" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="shadowRight" x1="0.7" y1="0.7" x2="0.3" y2="0.3">
                  <stop offset="0%" stopColor="black" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="black" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d={rightCurl
                  ? "M80 80 Q80 50 60 35 Q45 25 30 30 Q45 45 50 65 Q55 75 80 80Z"
                  : "M80 80 Q80 75 75 72 Q72 70 70 72 Q75 76 80 80Z"
                }
                fill="url(#curlGradRight)"
                className="transition-all duration-300"
              />
              <path
                d={rightCurl
                  ? "M80 80 Q80 50 60 35 Q45 25 30 30 Q45 45 50 65 Q55 75 80 80Z"
                  : "M80 80 Q80 75 75 72 Q72 70 70 72 Q75 76 80 80Z"
                }
                fill="url(#shadowRight)"
                className="transition-all duration-300"
              />
            </svg>
            {rightCurl && (
              <span className="absolute bottom-3 right-3 text-[10px] text-muted-foreground/40 font-serif italic">
                next
              </span>
            )}
          </div>
        )}

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2" data-testid="text-page-number">
          <span className="text-[10px] text-muted-foreground/30 font-serif tracking-widest">
            {currentPage + 1} / {totalPages}
          </span>
        </div>
      </div>

      {totalPages > 1 && (
        <p className="text-center text-[10px] text-muted-foreground/25 font-serif italic mt-3 tracking-wide">
          hover or tap the corners to turn the page
        </p>
      )}
    </div>
  );
}
