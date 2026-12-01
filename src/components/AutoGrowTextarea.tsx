import React, { useEffect, useLayoutEffect, useRef } from 'react';

type AutoGrowTextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  /** Jumlah baris minimum saat teks masih pendek. */
  minRows?: number;
};

/**
 * Textarea yang tingginya mengikuti seluruh isi teks,
 * sehingga tidak ada scrollbar di dalam kotak dan semua narasi langsung terbaca.
 */
export function AutoGrowTextarea({ minRows = 2, value, className = '', ...rest }: AutoGrowTextareaProps) {
  const ref = useRef<HTMLTextAreaElement | null>(null);

  const fit = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 2}px`;
  };

  useLayoutEffect(fit, [value]);

  // Sesuaikan ulang saat ukuran jendela berubah atau font selesai dimuat.
  useEffect(() => {
    window.addEventListener('resize', fit);
    document.fonts?.ready.then(fit).catch(() => undefined);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <textarea
      {...rest}
      ref={ref}
      rows={minRows}
      value={value}
      className={`${className} overflow-hidden resize-none`.trim()}
    />
  );
}
