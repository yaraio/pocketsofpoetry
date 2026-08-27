import { useState } from "react";
import { Link } from "wouter";
import { PaperPage, Flourish, FloralCorner } from "@/components/paper-page";
import { ThemeToggle } from "@/components/theme-toggle";
import { AmbientMusicToggle } from "@/components/ambient-music";
import { Feather, Send, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface GuestPoem {
  id: string;
  title: string;
  author: string;
  content: string;
  time: string;
}

const SEED_POEMS: GuestPoem[] = [
  {
    id: "seed-1",
    title: "between tides",
    author: "marina v.",
    content: `the sea does not ask
if you are ready
before it pulls you under.

it simply takes
what was always
half water anyway.`,
    time: "january, 2026",
  },
  {
    id: "seed-2",
    title: "tuesday morning",
    author: "Anonymous",
    content: `coffee going cold again.
the cat sleeping in the only
patch of sun.

i think this is what peace
looks like —
ordinary and easily missed.`,
    time: "february, 2026",
  },
  {
    id: "seed-3",
    title: "what remains",
    author: "caleb o.",
    content: `you left your handwriting
on a receipt in my coat pocket.
three items. nothing important.

i have washed that coat
four times now
and kept the receipt.`,
    time: "february, 2026",
  },
];

const STORAGE_KEY = "poetry-guestbook-poems";

function loadPoems(): GuestPoem[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function savePoems(poems: GuestPoem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(poems));
}

export default function GuestBook() {
  const [userPoems, setUserPoems] = useState<GuestPoem[]>(loadPoems);
  const [selectedPoem, setSelectedPoem] = useState<GuestPoem | null>(null);

  // Form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const allPoems = [...SEED_POEMS, ...userPoems];

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) return;
    const poem: GuestPoem = {
      id: Math.random().toString(36).slice(2),
      title: title.trim(),
      author: anonymous ? "Anonymous" : (authorName.trim() || "Anonymous"),
      content: content.trim(),
      time: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
    };
    const updated = [...userPoems, poem];
    setUserPoems(updated);
    savePoems(updated);
    setTitle("");
    setContent("");
    setAuthorName("");
    setAnonymous(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 left-4 z-50">
        <Link href="/">
          <span className="font-handwriting text-lg text-muted-foreground/50 cursor-pointer hover-elevate rounded-sm px-2 py-1">
            pockets of poetry
          </span>
        </Link>
      </div>
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        <AmbientMusicToggle />
        <ThemeToggle />
      </div>

      <div className="max-w-3xl mx-auto px-4 py-16 md:py-24">
        <motion.header
          className="text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-4">
            <Feather className="w-7 h-7 text-muted-foreground/40" strokeWidth={1} />
          </div>
          <h1 className="font-handwriting text-4xl md:text-5xl tracking-wide text-foreground mb-3">
            guest poems
          </h1>
          <p className="font-serif text-xs italic text-muted-foreground/50 tracking-wide">
            leave a piece of yourself here — your words are welcome.
          </p>
          <Flourish className="mt-6" />
        </motion.header>

        {/* Poem Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <AnimatePresence>
            {allPoems.map((poem) => (
              <motion.div
                key={poem.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPoem(poem)}
                className="cursor-pointer group"
              >
                <div className="paper-texture paper-shadow rounded-sm px-5 py-6 h-full flex flex-col justify-between hover-elevate transition-all border border-transparent hover:border-border/30 min-h-[110px]">
                  <p className="font-handwriting text-base text-foreground/80 group-hover:text-foreground transition-colors leading-snug mb-3">
                    {poem.title}
                  </p>
                  <div>
                    <div className="w-6 h-px bg-foreground/10 mb-2" />
                    <p className="font-serif text-[10px] italic text-muted-foreground/40 tracking-wide">
                      {poem.author}
                    </p>
                    <p className="font-serif text-[9px] text-muted-foreground/25 mt-0.5">
                      {poem.time}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Poem Modal */}
        <AnimatePresence>
          {selectedPoem && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div
                className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                onClick={() => setSelectedPoem(null)}
              />
              <motion.div
                className="relative z-10 w-full max-w-md"
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <PaperPage className="p-10 md:p-14 relative">
                  <FloralCorner position="top-left" />
                  <FloralCorner position="top-right" />
                  <FloralCorner position="bottom-left" />
                  <FloralCorner position="bottom-right" />
                  <button
                    onClick={() => setSelectedPoem(null)}
                    className="absolute top-4 right-4 text-muted-foreground/30 hover:text-muted-foreground/60 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="text-center mb-6">
                    <h2 className="font-handwriting text-2xl text-foreground mb-1">{selectedPoem.title}</h2>
                    <p className="font-serif text-xs italic text-muted-foreground/40">{selectedPoem.author}</p>
                  </div>
                  <Flourish className="mb-6" />
                  <div className="space-y-4">
                    {selectedPoem.content.split(/\n\s*\n/).map((stanza, si) => (
                      <div key={si} className="space-y-0">
                        {stanza.split("\n").map((line, li) => (
                          <p key={li} className="font-handwriting text-base leading-[1.85em] text-foreground/80 min-h-[1.85em]">
                            {line.trim() || "\u00A0"}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                  <p className="font-serif text-[9px] text-muted-foreground/25 text-center mt-8">{selectedPoem.time}</p>
                </PaperPage>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submission Form */}
        <Flourish className="mb-10" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <PaperPage className="p-8 md:p-12 relative">
            <FloralCorner position="top-left" />
            <FloralCorner position="top-right" />
            <div className="text-center mb-8">
              <h2 className="font-handwriting text-2xl text-foreground mb-1">share your poem</h2>
              <p className="font-serif text-xs italic text-muted-foreground/40">it will appear in the collection above.</p>
            </div>
            <Flourish className="mb-8" />
            <div className="space-y-5">
              <div>
                <label className="text-[10px] font-serif tracking-[0.25em] uppercase text-muted-foreground/40 block mb-1.5">poem title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="untitled is fine too..."
                  className="w-full px-3 py-2 text-sm font-handwriting bg-transparent border border-border/50 rounded-sm text-foreground/70 placeholder:text-muted-foreground/25 focus:outline-none focus:border-border"
                />
              </div>
              <div>
                <label className="text-[10px] font-serif tracking-[0.25em] uppercase text-muted-foreground/40 block mb-1.5">your poem *</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder={"write your poem here...\n\nuse blank lines to separate stanzas."}
                  rows={8}
                  className="w-full px-3 py-2 text-sm font-handwriting bg-transparent border border-border/50 rounded-sm text-foreground/70 placeholder:text-muted-foreground/25 focus:outline-none focus:border-border resize-none leading-relaxed"
                />
              </div>
              <div className="flex items-end gap-4">
                <div className="flex-1">
                  <label className="text-[10px] font-serif tracking-[0.25em] uppercase text-muted-foreground/40 block mb-1.5">your name</label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    disabled={anonymous}
                    placeholder={anonymous ? "anonymous" : "first name or pen name..."}
                    className="w-full px-3 py-2 text-sm font-handwriting bg-transparent border border-border/50 rounded-sm text-foreground/70 placeholder:text-muted-foreground/25 focus:outline-none focus:border-border disabled:opacity-40 disabled:cursor-not-allowed"
                  />
                </div>
                <label className="flex items-center gap-2 cursor-pointer mb-2 shrink-0">
                  <div
                    onClick={() => setAnonymous((v) => !v)}
                    className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-colors cursor-pointer ${anonymous ? "bg-foreground/20 border-foreground/30" : "border-border/50"}`}
                  >
                    {anonymous && <div className="w-2 h-2 rounded-sm bg-foreground/60" />}
                  </div>
                  <span className="font-serif text-xs text-muted-foreground/50">post anonymously</span>
                </label>
              </div>
              <div className="flex items-center justify-between pt-2">
                <AnimatePresence>
                  {submitted && (
                    <motion.p
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="font-handwriting text-sm text-muted-foreground/60 italic"
                    >
                      your poem is now part of this collection ✦
                    </motion.p>
                  )}
                </AnimatePresence>
                <button
                  onClick={handleSubmit}
                  disabled={!title.trim() || !content.trim()}
                  className="ml-auto flex items-center gap-2 px-4 py-2 rounded-sm border border-border/50 hover-elevate font-serif text-xs text-muted-foreground/60 hover:text-muted-foreground/80 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-3 h-3" />
                  submit poem
                </button>
              </div>
            </div>
          </PaperPage>
        </motion.div>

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
