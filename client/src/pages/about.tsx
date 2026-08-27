import { Link } from "wouter";
import { PaperPage, Flourish, FloralCorner } from "@/components/paper-page";
import { ThemeToggle } from "@/components/theme-toggle";
import { AmbientMusicToggle } from "@/components/ambient-music";
import { Feather, PenLine } from "lucide-react";
import { motion } from "framer-motion";

// Update this whenever you start a new collection!
const CURRENTLY_WRITING = {
  collection: "the little things",
  note: "small moments, big feelings — finding the sacred in the ordinary.",
};

export default function About() {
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

            <div className="text-center mb-10">
              <h1 className="font-handwriting text-3xl md:text-4xl tracking-wide text-foreground mb-2" data-testid="text-about-title">
                about the author
              </h1>
            </div>

            <Flourish className="mb-10" />

            <div className="space-y-6 font-serif text-foreground/75 leading-relaxed text-sm md:text-base" data-testid="text-about-content">
              <p>
                Hello! I'm a writer who believes that vulnerability and raw emotion compose the greatest strength of humanity. I write poetry and prose about the things
                that keep me up at night, where my mind goes when the world becomes still — love, longing, the cosmos, and the quiet moments
                in between.
              </p>
              <p>
                The words I pour onto the page resemble the center of my work. Emotion, intimacy, connection, vulnerability. What it means to be human. Finding the greatest significance in the smallest, most seemingly mundane things. Embracing all aspects of life, the complete cycle of humanity and living.
              </p>
              <p>
                When I'm not writing, I'm probably watching the night sky, petting my cat, or going to the gym. My greatest hope is that my words evoke emotion; whether it's feelings you didn't know you had, or comfort knowing that you're not alone, every word corresponds to a feeling, emulating a completedness that makes you feel seen.
              </p>
              <p className="font-handwriting text-base md:text-lg text-foreground/60 pt-4">
                thank you for reading.
              </p>
            </div>

            <Flourish className="mt-10 mb-10" />

            {/* Currently Writing */}
            <div className="flex items-start gap-3 bg-accent/40 rounded-sm px-5 py-4 border border-border/30">
              <PenLine className="w-4 h-4 text-muted-foreground/40 mt-0.5 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-[10px] font-serif tracking-[0.25em] uppercase text-muted-foreground/40 mb-1">currently writing</p>
                <p className="font-handwriting text-base text-foreground/70">{CURRENTLY_WRITING.collection}</p>
                <p className="font-serif text-xs italic text-muted-foreground/50 mt-0.5">{CURRENTLY_WRITING.note}</p>
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <Feather className="w-5 h-5 text-muted-foreground/20" strokeWidth={1} />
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
