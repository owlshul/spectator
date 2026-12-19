import React, { useEffect, useState } from 'react';
import { X, ChevronRight, ExternalLink, Film } from 'lucide-react';
import { GENRES, MOVIES, PEOPLE, SpeakerId } from '../data/chatGraph';
import { MOVIE_META } from '../data/movieMeta';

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
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Collapse Plot & Trailer whenever switching to another movie
  useEffect(() => {
    setDetailsOpen(false);
  }, [selectedId]);

  if (!selectedId) return null;

  const containerClasses =
    'fixed z-30 flex flex-col rounded-2xl border border-white/14 bg-[#0A0A0C]/92 backdrop-blur-xl shadow-2xl overflow-hidden ' +
    'left-3 right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] max-h-[52dvh] ' +
    'md:left-auto md:top-4 md:right-4 md:bottom-auto md:max-h-[calc(100dvh-8.5rem)] md:w-[310px] lg:w-[360px]';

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
  const meta = MOVIE_META[movie.id];
  const ytSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${movie.title} official trailer`
  )}`;

  return (
    <aside className={containerClasses}>
      <div className="p-3.5 md:p-4 border-b border-white/10 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="font-mono-hud text-[10px] uppercase tracking-[0.12em] text-white/50">
            {genre?.label}
          </span>
          <h2 className="mt-1 text-base md:text-lg font-semibold text-white leading-snug">
            {movie.title}
          </h2>
          {meta?.tagline && (
            <p className="text-[11px] font-mono-hud text-white/45 mt-0.5 truncate">
              {meta.tagline}
            </p>
          )}
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-white/45 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Body: Replies + Collapsible Plot & Trailer */}
      <div className="p-3.5 md:p-4 overflow-y-auto space-y-3">
        {/* Actual Chat Replies */}
        <div className="space-y-2">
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

        {/* Collapsible Plot & Trailer */}
        {meta && (
          <div className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden">
            <button
              onClick={() => setDetailsOpen((v) => !v)}
              className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-white/75 hover:text-white hover:bg-white/[0.04] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Film className="w-3.5 h-3.5 text-white/50" />
                <span>Plot & Trailer</span>
              </span>
              <ChevronRight
                className={`w-3.5 h-3.5 text-white/45 transition-transform duration-200 ${
                  detailsOpen ? 'rotate-90' : ''
                }`}
              />
            </button>

            {detailsOpen && (
              <div className="px-3 pb-3 pt-1 space-y-2.5 border-t border-white/8">
                <p className="text-[11.5px] leading-relaxed text-white/70">
                  {meta.summary}
                </p>

                {meta.youtubeId ? (
                  <div className="space-y-1.5">
                    <div className="aspect-video w-full rounded-lg overflow-hidden border border-white/12 bg-black">
                      <iframe
                        src={`https://www.youtube.com/embed/${meta.youtubeId}?rel=0`}
                        title={`${movie.title} trailer`}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                    <a
                      href={`https://www.youtube.com/watch?v=${meta.youtubeId}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[10.5px] font-mono-hud text-white/45 hover:text-white transition-colors"
                    >
                      <span>Open on YouTube</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ) : (
                  <a
                    href={ytSearchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.1] text-[11px] font-mono-hud text-white/80 transition-colors"
                  >
                    <span>Search Trailer on YouTube</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
