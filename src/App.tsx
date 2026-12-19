import { useEffect, useMemo, useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { CinemaGraph3D, FocusFilter } from './components/CinemaGraph3D';
import { ReactionCard } from './components/ReactionCard';
import { CommandSearch } from './components/CommandSearch';
import { GENRES, MOVIES, PEOPLE } from './data/chatGraph';

export function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusFilter, setFocusFilter] = useState<FocusFilter>('all');
  const [resetTrigger, setResetTrigger] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);

  const hoveredLabel = useMemo(() => {
    if (!hoveredId || hoveredId === selectedId) return null;
    const movie = MOVIES.find((m) => m.id === hoveredId);
    if (movie) return { title: movie.title, quote: movie.quickQuote };
    const person = PEOPLE.find((p) => p.id === hoveredId);
    if (person) return { title: person.name, quote: person.subtitle };
    return null;
  }, [hoveredId, selectedId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        if (searchOpen) setSearchOpen(false);
        else if (selectedId) setSelectedId(null);
        else if (focusFilter !== 'all') setFocusFilter('all');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, selectedId, focusFilter]);

  const handleReset = () => {
    setSelectedId(null);
    setFocusFilter('all');
    setResetTrigger((n) => n + 1);
  };

  return (
    <div className="relative w-screen h-[100dvh] bg-[#060607] text-[#F2F2F0] overflow-hidden">
      <CinemaGraph3D
        selectedId={selectedId}
        onSelect={setSelectedId}
        onHover={setHoveredId}
        focusFilter={focusFilter}
        resetTrigger={resetTrigger}
      />

      <div className="fixed inset-0 obsidian-vignette z-10" />

      {/* Top Responsive Header Row */}
      <header className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-3 right-3 md:top-4 md:left-4 md:right-4 z-20 flex items-start justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex flex-col gap-0.5 rounded-2xl border border-white/10 bg-[#09090B]/78 backdrop-blur-xl px-3.5 py-2 md:px-4 md:py-2.5 shadow-xl min-w-0">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_#fff] shrink-0" />
            <h1 className="font-mono-hud text-[11px] md:text-xs font-medium tracking-[0.12em] md:tracking-[0.14em] uppercase text-white truncate">
              Rabia × Rudra // 2 AM Map
            </h1>
          </div>
          <p className="text-[10px] md:text-[11px] font-mono-hud text-white/45 pl-3.5 truncate">
            {MOVIES.length} titles · click any dot
          </p>
        </div>

        {/* Search & Reset (always accessible on mobile; yields right edge when desktop card opens) */}
        <div
          className={`pointer-events-auto flex items-center gap-1.5 shrink-0 transition-opacity ${
            selectedId ? 'md:opacity-0 md:pointer-events-none' : 'opacity-100'
          }`}
        >
          <button
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-white/12 bg-[#09090B]/78 backdrop-blur-xl text-xs text-white/75 hover:text-white hover:border-white/25 transition-all cursor-pointer shadow-lg"
            title="Search (⌘K)"
          >
            <Search className="w-3.5 h-3.5 text-white/55" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline font-mono-hud text-[10px] px-1.5 py-0.5 rounded bg-white/8 text-white/50">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-xl border border-white/12 bg-[#09090B]/78 backdrop-blur-xl text-white/60 hover:text-white hover:border-white/25 transition-all cursor-pointer shadow-lg"
            title="Reset view (Esc)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hover Quick Quote Pill (Desktop / Pointer hover) */}
      {hoveredLabel && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-20 pointer-events-none max-w-[calc(100vw-2rem)] md:max-w-md px-4 py-1.5 rounded-full border border-white/15 bg-[#0A0A0D]/90 backdrop-blur-xl shadow-2xl hidden sm:flex items-center gap-2.5">
          <span className="text-xs font-semibold text-white shrink-0">
            {hoveredLabel.title}
          </span>
          <span className="text-[11px] font-mono-hud text-white/65 truncate">
            {hoveredLabel.quote}
          </span>
        </div>
      )}

      {/* Bottom Responsive Filter Dock (yields cleanly on mobile while a card is open) */}
      <nav
        className={`fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] md:bottom-4 left-3 right-3 md:left-1/2 md:right-auto md:-translate-x-1/2 z-20 md:max-w-[calc(100vw-2rem)] flex-col items-center gap-1.5 ${
          selectedId ? 'hidden md:flex' : 'flex'
        }`}
      >
        <div className="w-full md:w-auto overflow-x-auto no-scrollbar flex items-center md:justify-center gap-1 rounded-2xl border border-white/12 bg-[#09090B]/84 backdrop-blur-xl p-1.5 shadow-2xl">
          {(
            [
              ['all', 'All'],
              ['rabia', 'Rabia'],
              ['rudra', 'Rudra'],
              ['cameos', 'Anshul & Vinay'],
            ] as [FocusFilter, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                setSelectedId(null);
                setFocusFilter(id);
              }}
              className={`px-3 py-1 rounded-xl text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                focusFilter === id
                  ? 'bg-white text-black'
                  : 'text-white/65 hover:text-white hover:bg-white/8'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="w-full md:w-auto overflow-x-auto no-scrollbar flex items-center md:justify-center gap-1">
          {GENRES.map((g) => {
            const active = focusFilter === g.id;
            return (
              <button
                key={g.id}
                onClick={() => {
                  setSelectedId(null);
                  setFocusFilter(active ? 'all' : g.id);
                }}
                className={`px-2.5 py-0.5 rounded-full font-mono-hud text-[10px] whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                  active
                    ? 'bg-white/20 border-white/45 text-white'
                    : 'bg-[#09090B]/70 border-white/8 text-white/45 hover:text-white/80'
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Clean Responsive Reaction Card */}
      <ReactionCard
        selectedId={selectedId}
        onClose={() => setSelectedId(null)}
        onSelect={(id) => setSelectedId(id)}
      />

      <CommandSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={(id) => setSelectedId(id)}
      />
    </div>
  );
}

export default App;
