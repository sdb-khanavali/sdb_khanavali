import { useState, type ImgHTMLAttributes } from 'react';

// These two public uploads have matching local derivatives. New uploads get unique
// URLs, so they continue to use the original storage URL without any rewriting.
const mealUpload = document.getElementById('meal-preload')?.dataset.upload;
const rotiUpload = 'https://njttvfnffnhlgxtqzjqh.supabase.co/storage/v1/object/public/sdb-media/smaller-meals/1798740645404-htvrf.jpg';
const localPhotos = new Map([
  ['full-banana-leaf-meal', 1024], ['exterior', 1024], ['dining-hall', 1024],
  ['hall-1', 1024], ['kitchen-view', 1024], ['patio', 1024], ['reception', 1024],
  ['chapathi-palya', 1152], ['holige-ghee', 1152], ['catering-meal', 1280],
]);

// Match the carousel's grid, padding and border, including the preload in index.html.
export const heroSizes = '(min-width: 1280px) 580px, (min-width: 1024px) calc(50vw - 60px), (min-width: 640px) calc(100vw - 56px), calc(100vw - 40px)';

function webpCandidates(src: string, preview: boolean) {
  const name = src === mealUpload ? 'full-banana-leaf-meal'
    : src === rotiUpload ? 'jolada-roti-palya'
    : /^\/images\/([a-z0-9-]+)\.jpg$/.exec(src)?.[1];
  if (!name) return;
  // Only the uploaded meal has a 1280px original. Use the original roti for zoom.
  const max = src === mealUpload && preview ? 1280
    : src === rotiUpload ? (preview ? 0 : 320) : localPhotos.get(name);
  if (!max) return;
  const widths = name === 'full-banana-leaf-meal' ? [160, 320, 480, 672, 768, 1024] : [160, 320, 480, 768, 1024];
  return [...widths.filter(width => width < max), max]
    .map(width => `/images/webp/${name}-${width}.webp ${width}w`).join(', ');
}

type PhotoProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  sizes: string;
  alt: string;
  preview?: boolean;
};

export function ResponsivePhoto({ src, sizes, preview = false, onError, ...props }: PhotoProps) {
  const [failedSource, setFailedSource] = useState('');
  const candidates = failedSource === src ? undefined : webpCandidates(src, preview);
  return (
    <picture className="contents">
      {candidates && <source type="image/webp" srcSet={candidates} sizes={sizes} />}
      <img loading="lazy" decoding="async" {...props} src={src}
        onError={event => {
          if (candidates && event.currentTarget.currentSrc.endsWith('.webp')) {
            setFailedSource(src);
          } else {
            onError?.(event);
          }
        }}
      />
    </picture>
  );
}
