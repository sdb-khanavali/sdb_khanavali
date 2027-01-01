import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { COPY, Language } from '../../data/khanavaliContent';
import { ResponsivePhoto } from './ResponsivePhoto';

export interface Photo {
  src: string;
  caption: string;
}

interface ViewerProps {
  photos: Photo[];
  start: number;
  lang: Language;
  onClose: () => void;
}

export function PhotoViewer({ photos, start, lang, onClose }: ViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const photo = photos[index];
  const t = COPY[lang];
  const move = (step: number) => setIndex(i => (i + step + photos.length) % photos.length);

  useLayoutEffect(() => {
    const el = dialog.current!;
    const trigger = document.activeElement;
    el.showModal();
    return () => {
      el.close();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="photo-caption"
      onCancel={onClose}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
      }}
      className="animate-scale-in w-[94vw] max-w-4xl overflow-auto rounded-2xl bg-cream-50 text-ink-900 shadow-2xl backdrop:bg-black/80"
    >
      <div>
        <ResponsivePhoto src={photo.src} alt={photo.caption} preview loading="eager"
          sizes="(min-width: 954px) 896px, 94vw"
          className="h-[min(68dvh,65vw)] w-full bg-black object-contain" />
        <div className="flex items-center gap-2 p-3 sm:gap-4">
          {photos.length > 1 && (
            <>
              <button aria-label={t.previousPhoto} onClick={() => move(-1)} className="rounded-full bg-leaf-800 p-2.5 text-white">
                <ChevronLeft size={20} />
              </button>
              <button aria-label={t.nextPhoto} onClick={() => move(1)} className="rounded-full bg-leaf-800 p-2.5 text-white">
                <ChevronRight size={20} />
              </button>
            </>
          )}
          <p id="photo-caption" aria-live="polite" className="flex-1 text-xs font-semibold sm:text-sm">
            {photo.caption}
          </p>
          <button aria-label={t.close} onClick={onClose} className="rounded-full bg-cream-200 p-2.5">
            <X size={20} />
          </button>
        </div>
      </div>
    </dialog>
  );
}
