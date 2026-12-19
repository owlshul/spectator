import React from 'react';
import { X } from 'lucide-react';
import { GENRES, MOVIES, PEOPLE, SpeakerId } from '../data/chatGraph';

interface ReactionCardProps {
  selectedId: string | null;
  onClose: () => void;
  onSelect: (id: string) => void;
}

const SPEAKER_LABEL: Record<SpeakerId, { name: string; primary: boolean; tag?: string }> = {
  rabia: { name: 'Rabia', primary: true },
  rudra: { name: 'Rudra', primary: true },
  anshul: { name: 'Anshul 🔫', primary: false, tag: 'spectator' },
  'anshul-k': { name: 'Anshul Kiroriwal', primary: false, tag: 'cameo' },
  vinay: { name: 'Vinay', primary: false, tag: 'cameo' },
};

export const ReactionCard: React.FC<ReactionCardProps> = ({
  selectedId,
  onClose,
  onSelect,
}) => {
  if (!selectedId) return null;

  const containerClasses =
    'fixed z-30 flex flex-col rounded-2xl border border-white/14 bg-[#0A0A0C]/92 backdrop-blur-xl shadow-2xl overflow-hidden ' +
    'left-3 right-3 bottom-24 max-h-[44vh] ' +
    'md:left-auto md:top-4 md:right-4 md:bottom-auto md:max-h-[calc(100vh-8rem)] md:w-[340px]';

  const person = PEOPLE.find((p) => p.id === selectedId);
  if (person) {
    const relatedMovies = MOVIES.filter((m) => m.speakers.includes(person.id));
    return (
      <aside className={containerClasses}>
        <div className="p-3.5 md:p-4 border-b border-white/10 flex items-start justify-between gap-2">
          <div>
            <span className="font-mono-hud text-[9.5px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-full bg-white/10 text-white/75">
              {person.role === 'primary' ? 'Main Voice' : 'Cameo Replier'}
            </span>
            <h2 className="mt-1.5 text-base md:text-lg font-semibold text-white">
              {person.name}
            </h2>
            <p className="text-xs text-white/55 mt-0.5">{person.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/45 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3.5 md:p-4 overflow-y-auto space-y-1.5">
          <div className="font-mono-hud text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">
            Mentioned / Replied ({relatedMovies.length})
          </div>
          {relatedMovies.map((m) => (
            <button
              key={m.id}
              onClick={() => onSelect(m.id)}
              className="w-full text-left px-3 py-2 rounded-xl border border-white/8 bg-white/[0.02] hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              <div className="text-xs font-medium text-white/90">{m.title}</div>
              <div className="text-[11px] font-mono-hud text-white/45 truncate mt-0.5">
                {m.quickQuote}
              </div>
            </button>
          ))}
        </div>
      </aside>
    );
  }

  const movie = MOVIES.find((m) => m.id === selectedId);
  if (!movie) return null;
  const genre = GENRES.find((g) => g.id === movie.genreId);

  return (
    <aside className={containerClasses}>
      <div className="p-3.5 md:p-4 border-b border-white/10 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono-hud text-[10px] uppercase tracking-[0.12em] text-white/50">
              {genre?.label}
            </span>
            {movie.vetoedBy?.map((who) => (
              <span
                key={who}
                className="font-mono-hud text-[9.5px] uppercase tracking-wider px-1.5 py-0.5 rounded border border-dashed border-white/30 text-white/70"
              >
                {who} vetoed
              </span>
            ))}
          </div>
          <h2 className="mt-1 text-base md:text-lg font-semibold text-white leading-snug">
            {movie.title}
          </h2>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-white/45 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Actual Chat Replies */}
      <div className="p-3.5 md:p-4 overflow-y-auto space-y-2">
        {movie.replies.map((reply, idx) => {
          const sp = SPEAKER_LABEL[reply.speaker];
          return (
            <div
              key={idx}
              className={`rounded-xl p-2.5 md:p-3 border ${
                sp.primary
                  ? 'border-white/15 bg-white/[0.04]'
                  : 'border-white/8 bg-white/[0.015]'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <button
                  onClick={() => onSelect(reply.speaker)}
                  className={`text-[11px] font-medium cursor-pointer hover:underline ${
                    sp.primary ? 'text-white' : 'text-white/65'
                  }`}
                >
                  {sp.name}
                </button>
                {sp.tag && (
                  <span className="font-mono-hud text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/8 text-white/45">
                    {sp.tag}
                  </span>
                )}
              </div>
              <p className="text-xs leading-relaxed text-white/85">
                “{reply.text}”
              </p>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
