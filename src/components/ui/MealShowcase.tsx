import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { COPY, Language } from '../../data/khanavaliContent';
import type { Photo } from './PhotoViewer';
import { heroSizes, ResponsivePhoto } from './ResponsivePhoto';

interface ShowcaseProps {
  photos: Photo[];
  lang: Language;
  viewerOpen: boolean;
  onOpen: (index: number) => void;
  onMealError: () => void;
}

export function MealShowcase({ photos, lang, viewerOpen, onOpen, onMealError }: ShowcaseProps) {
  const t = COPY[lang];
  const [slide, setSlide] = useState(0);
  const [requested, setRequested] = useState(0);
  const [upcoming, setUpcoming] = useState<number | null>(null);
  const [ready, setReady] = useState<string[]>([]);
  const [playing, setPlaying] = useState(true);
  const advancing = playing && !viewerOpen && photos.length > 1;
  const current = photos[slide];
  const choose = (index: number) => {
    setRequested((index + photos.length) % photos.length);
  };

  // Keep the current photo visible until the selected frame is decoded.
  const targetReady = ready.includes(photos[requested].src);
  useEffect(() => {
    if (targetReady) setSlide(requested);
  }, [requested, targetReady]);

  const currentReady = ready.includes(current.src);
  useEffect(() => {
    if (!advancing || !currentReady || requested !== slide) return;
    const next = (slide + 1) % photos.length;
    const warm = window.setTimeout(() => setUpcoming(next), 2500);
    const timer = window.setTimeout(() => setRequested(next), 3500);
    return () => {
      window.clearTimeout(warm);
      window.clearTimeout(timer);
    };
  }, [advancing, currentReady, requested, slide, photos.length]);

  const control = 'grid h-10 w-10 place-items-center rounded-full bg-black/40 text-white ring-1 ring-white/40 hover:bg-leaf-800';
  return (
    <div className="min-w-0 lg:col-span-6">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white bg-leaf-900 shadow-xl">
        <button
          className="relative block h-full w-full"
          onClick={() => onOpen(slide)}
        >
          {photos.map((photo, i) => (
            i === slide || i === requested || i === upcoming || ready.includes(photo.src)
          ) && (
            <ResponsivePhoto
              key={i}
              src={photo.src}
              sizes={heroSizes}
              loading="eager"
              onLoad={async event => {
                const img = event.currentTarget;
                await img.decode().catch(() => {});
                if (img.complete && img.naturalWidth) {
                  setReady(prev => prev.includes(photo.src) ? prev : [...prev, photo.src]);
                }
              }}
              onError={i === 0 ? onMealError : () => setRequested(slide)}
              fetchPriority={i === requested ? 'high' : 'low'}
              alt={i === slide ? photo.caption : ''}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                i === slide ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </button>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/85 to-transparent px-3 pb-3 pt-12 text-white sm:px-5 sm:pb-5">
          <p className="self-center text-xs font-semibold sm:text-sm">{current.caption}</p>
          <div className="pointer-events-auto flex shrink-0 gap-1.5">
            <button className={control} onClick={() => choose(slide - 1)} aria-label={t.previousPhoto}>
              <ChevronLeft size={20} />
            </button>
            <button className={control} onClick={() => setPlaying(v => !v)} aria-label={playing ? t.pause : t.play}>
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button className={control} onClick={() => choose(slide + 1)} aria-label={t.nextPhoto}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        {advancing && currentReady && <div key={slide} className="animate-slide-progress absolute bottom-0 left-0 h-1 w-full bg-ghee-400" />}
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-2">
        {photos.map((photo, i) => (
          <button key={i} onClick={() => choose(i)} aria-pressed={slide === i}
            className="overflow-hidden rounded-lg border-2 border-white opacity-75 hover:opacity-100 aria-pressed:border-maroon-600 aria-pressed:opacity-100 sm:rounded-xl">
            <ResponsivePhoto fetchPriority="low" src={photo.src} alt={photo.caption}
              sizes="(min-width: 1024px) 76px, (min-width: 640px) 13vw, 12vw"
              className="h-11 w-full object-cover sm:h-16" />
          </button>
        ))}
      </div>
    </div>
  );
}
