import { useState, useEffect, useRef } from "react";

// Single shared audio element — created once, lives forever
const audio = typeof window !== "undefined" ? (() => {
  const a = new Audio("/clairdelune.mp3");
  a.loop = true;
  a.volume = 0.4;
  return a;
})() : null;

export function AmbientMusicToggle() {
  const [on, setOn] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [showVolume, setShowVolume] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Sync on mount in case music was already playing
  useEffect(() => {
    if (audio) setOn(!audio.paused);
  }, []);

  // Close slider on outside click
  useEffect(() => {
    if (!showVolume) return;
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowVolume(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showVolume]);

  const togglePlay = () => {
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
      setOn(true);
    } else {
      audio.pause();
      setOn(false);
    }
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audio) audio.volume = val;
  };

  const VolumeIcon = () => {
    if (volume === 0) return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
      </svg>
    );
    if (volume < 0.5) return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
      </svg>
    );
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
      </svg>
    );
  };

  return (
    <div className="flex items-center gap-1 relative" ref={wrapperRef}>

      {/* Floating volume panel */}
      {showVolume && (
        <div className="absolute right-0 top-10 z-50 paper-texture paper-shadow rounded-sm px-4 py-3 flex items-center gap-3 border border-border/20 min-w-[160px]">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground/35 shrink-0">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          </svg>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolume}
            className="flex-1 cursor-pointer"
            style={{ accentColor: "hsl(var(--foreground) / 0.4)" }}
          />
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground/35 shrink-0">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
          </svg>
        </div>
      )}

      {/* Volume icon button */}
      <button
        onClick={() => setShowVolume(v => !v)}
        title="Adjust volume"
        className="w-8 h-8 flex items-center justify-center rounded-sm hover-elevate text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors"
      >
        <VolumeIcon />
      </button>

      {/* Play / pause button */}
      <button
        onClick={togglePlay}
        title={on ? "Pause Clair de Lune" : "Play Clair de Lune"}
        className="w-8 h-8 flex items-center justify-center rounded-sm hover-elevate text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors"
      >
        {on ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 18V5l12-2v13"/>
            <circle cx="6" cy="18" r="3"/>
            <circle cx="18" cy="16" r="3"/>
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 18V5l12-2v13"/>
            <circle cx="6" cy="18" r="3"/>
            <circle cx="18" cy="16" r="3"/>
            <line x1="2" y1="2" x2="22" y2="22"/>
          </svg>
        )}
      </button>
    </div>
  );
}
