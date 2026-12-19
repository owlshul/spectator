import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, CornerDownLeft } from 'lucide-react';
import { MOVIES } from '../data/chatGraph';

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
}

export const CommandSearch: React.FC<CommandSearchProps> = ({
  open,
  onClose,
  onSelect,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOVIES.slice(0, 10);
    return MOVIES.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.quickQuote.toLowerCase().includes(q) ||
        m.replies.some((r) => r.text.toLowerCase().includes(q))
    ).slice(0, 12);
  }, [query]);

  useEffect(() => setActiveIdx(0), [results.length]);

  if (!open) return null;

  const choose = (id: string) => {
    onSelect(id);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0C0C0F]/95 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIdx((i) => Math.min(i + 1, results.length - 1));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIdx((i) => Math.max(i - 1, 0));
          } else if (e.key === 'Enter' && results[activeIdx]) {
            e.preventDefault();
            choose(results[activeIdx].id);
          } else if (e.key === 'Escape') {
            e.preventDefault();
            onClose();
          }
        }}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
          <Search className="w-4 h-4 text-white/45 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a movie or quote (e.g. dev d, ice skating, klaus)..."
            className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 text-white/40 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[320px] overflow-y-auto p-2">
          {results.map((m, idx) => (
            <button
              key={m.id}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => choose(m.id)}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left cursor-pointer ${
                idx === activeIdx ? 'bg-white/10' : 'hover:bg-white/[0.05]'
              }`}
            >
              <div className="min-w-0">
                <div className="text-sm font-medium text-white truncate">{m.title}</div>
                <div className="text-[11px] font-mono-hud text-white/50 truncate">
                  {m.quickQuote}
                </div>
              </div>
              {idx === activeIdx && (
                <CornerDownLeft className="w-3.5 h-3.5 text-white/60 shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
