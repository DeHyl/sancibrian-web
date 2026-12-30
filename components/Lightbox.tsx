"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDictionary } from "@/lib/i18n/DictionaryProvider";

export interface LightboxImage {
  url: string;
  alt: string;
}

/** Transparent button that covers a photo tile. Its parent must be `relative`. */
export function ZoomButton({ alt, onClick }: { alt: string; onClick: () => void }) {
  const { dict } = useDictionary();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${dict.lightbox.open}: ${alt}`}
      aria-haspopup="dialog"
      className="absolute inset-0 z-10 w-full h-full cursor-zoom-in rounded-[inherit] focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-perla"
    />
  );
}

/** Opens `images` full screen: `const { open, lightbox } = useLightbox(images)`. */
export function useLightbox(images: LightboxImage[]) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const lightbox =
    index === null ? null : (
      <Lightbox images={images} index={index} onChange={setIndex} onClose={close} />
    );
  return { open: setIndex, lightbox };
}

const CONTROL =
  "absolute z-10 flex items-center justify-center w-12 h-12 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

function Lightbox({
  images,
  index,
  onChange,
  onClose,
}: {
  images: LightboxImage[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const { dict } = useDictionary();
  const t = dict.lightbox;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const image = images[index];
  const move = (step: number) => onChange((index + step + images.length) % images.length);

  // The native dialog keeps focus inside, closes on Escape and sits above every other layer.
  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    if (dialog && !dialog.open) dialog.showModal();
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={image.alt}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      className="fixed inset-0 m-0 p-0 w-screen h-[100dvh] max-w-none max-h-none border-0 bg-black/95 text-white overflow-hidden backdrop:bg-transparent"
    >
      <div
        className="absolute inset-0"
        onClick={onClose}
        onTouchStart={(e) => {
          touch.current =
            e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
        }}
      >
        <div className="absolute inset-x-0 inset-y-16 md:inset-x-20">
          <Image key={image.url} src={image.url} alt={image.alt} fill sizes="100vw" className="object-contain" />
        </div>
      </div>

      <button type="button" onClick={onClose} aria-label={t.close} className={`${CONTROL} top-2 right-2`}>
        <Icon d="M6 6l12 12M18 6L6 18" />
      </button>
      {images.length > 1 && (
        <>
          <button type="button" onClick={() => move(-1)} aria-label={t.previous} className={`${CONTROL} left-2 top-1/2 -translate-y-1/2`}>
            <Icon d="M15 5l-7 7 7 7" />
          </button>
          <button type="button" onClick={() => move(1)} aria-label={t.next} className={`${CONTROL} right-2 top-1/2 -translate-y-1/2`}>
            <Icon d="M9 5l7 7-7 7" />
          </button>
          <p aria-live="polite" className="absolute bottom-4 inset-x-0 text-center text-base pointer-events-none">
            {index + 1} / {images.length}
          </p>
        </>
      )}
    </dialog>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
