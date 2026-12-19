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
    <div className="relative w-screen h-screen bg-[#060607] text-[#F2F2F0] overflow-hidden">
      <CinemaGraph3D
        selectedId={selectedId}
        onSelect={setSelectedId}
        onHover={setHoveredId}
        focusFilter={focusFilter}
        resetTrigger={resetTrigger}
      />

      <div className="fixed inset-0 obsidian-vignette z-10" />

      {/* Top-Left Minimal Identity */}
      <header className="fixed top-4 left-4 z-20 pointer-events-none">
        <div className="pointer-events-auto inline-flex flex-col gap-0.5 rounded-2xl border border-white/10 bg-[#09090B]/75 backdrop-blur-xl px-4 py-2.5 shadow-xl">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]" />
            <h1 className="font-mono-hud text-xs font-medium tracking-[0.14em] uppercase text-white">
              Rabia × Rudra // 2 AM Movie Map
            </h1>
          </div>
          <p className="text-[11px] font-mono-hud text-white/45 pl-4">
            {MOVIES.length} titles · ft. Anshul & Vinay replies · click any dot
          </p>
        </div>
      </header>

      {/* Top-Right Search & Reset */}
      {!selectedId && (
        <div className="fixed top-4 right-4 z-20 flex items-center gap-2">
          <button
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/12 bg-[#09090B]/75 backdrop-blur-xl text-xs text-white/75 hover:text-white hover:border-white/25 transition-all cursor-pointer shadow-lg"
          >
            <Search className="w-3.5 h-3.5 text-white/55" />
            <span>Search</span>
            <kbd className="font-mono-hud text-[10px] px-1.5 py-0.5 rounded bg-white/8 text-white/50">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-xl border border-white/12 bg-[#09090B]/75 backdrop-blur-xl text-white/60 hover:text-white hover:border-white/25 transition-all cursor-pointer shadow-lg"
            title="Reset view (Esc)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Hover Quick Quote Pill */}
      {hoveredLabel && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-20 pointer-events-none max-w-md px-4 py-1.5 rounded-full border border-white/15 bg-[#0A0A0D]/90 backdrop-blur-xl shadow-2xl flex items-center gap-2.5">
          <span className="text-xs font-semibold text-white shrink-0">
            {hoveredLabel.title}
          </span>
          <span className="text-[11px] font-mono-hud text-white/65 truncate">
            {hoveredLabel.quote}
          </span>
        </div>
      )}

      {/* Bottom Minimal Filter Dock */}
      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 max-w-[calc(100vw-2rem)] flex flex-col items-center gap-1.5">
        <div className="flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-white/12 bg-[#09090B]/82 backdrop-blur-xl p-1.5 shadow-2xl">
          {(
            [
              ['all', 'All'],
              ['rabia', 'Rabia'],
              ['rudra', 'Rudra'],
              ['vetoed', 'Rudra Vetoed 🤮'],
              ['cameos', 'Anshul & Vinay'],
            ] as [FocusFilter, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                setSelectedId(null);
                setFocusFilter(id);
              }}
              className={`px-3 py-1 rounded-xl text-[11px] font-medium transition-colors cursor-pointer ${
                focusFilter === id
                  ? 'bg-white text-black'
                  : 'text-white/65 hover:text-white hover:bg-white/8'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1">
          {GENRES.map((g) => {
            const active = focusFilter === g.id;
            return (
              <button
                key={g.id}
                onClick={() => {
                  setSelectedId(null);
                  setFocusFilter(active ? 'all' : g.id);
                }}
                className={`px-2.5 py-0.5 rounded-full font-mono-hud text-[10px] transition-colors cursor-pointer border ${
                  active
                    ? 'bg-white/20 border-white/45 text-white'
                    : 'bg-[#09090B]/65 border-white/8 text-white/45 hover:text-white/80'
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Clean Single Reaction Card */}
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
