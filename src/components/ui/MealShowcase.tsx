import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { COPY, Language } from '../../data/khanavaliContent';
import type { Photo } from './PhotoViewer';

interface ShowcaseProps {
  photos: Photo[];
  lang: Language;
  onOpen: (index: number) => void;
  onMealError: () => void;
}

export function MealShowcase({ photos, lang, onOpen, onMealError }: ShowcaseProps) {
  const t = COPY[lang];
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = photos[slide];
  const choose = (index: number) => {
    setPlaying(false);
    setSlide((index + photos.length) % photos.length);
  };

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setSlide(i => (i + 1) % photos.length), 3500);
    return () => window.clearInterval(timer);
  }, [playing, photos.length]);

  const control = 'grid h-10 w-10 place-items-center rounded-full bg-black/40 text-white ring-1 ring-white/40 hover:bg-leaf-800';
  return (
    <div className="min-w-0 lg:col-span-6">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white bg-leaf-900 shadow-xl">
        <button
          className="block h-full w-full"
          onClick={() => { setPlaying(false); onOpen(slide); }}
        >
          <img
            key={current.src}
            src={current.src}
            onError={slide === 0 ? onMealError : undefined}
            fetchPriority="high"
            alt={current.caption}
            className="h-full w-full object-cover"
          />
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
        {playing && <div key={slide} className="animate-slide-progress absolute bottom-0 left-0 h-1 w-full bg-ghee-400" />}
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-2">
        {photos.map((photo, i) => (
          <button key={photo.src} onClick={() => choose(i)} aria-pressed={slide === i}
            className="overflow-hidden rounded-lg border-2 border-white opacity-75 hover:opacity-100 aria-pressed:border-maroon-600 aria-pressed:opacity-100 sm:rounded-xl">
            <img loading="lazy" fetchPriority="low" src={photo.src} alt={photo.caption} className="h-11 w-full object-cover sm:h-16" />
          </button>
        ))}
      </div>
    </div>
  );
}
