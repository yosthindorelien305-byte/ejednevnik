'use client';

import React, { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';

export function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <section id="gallery" className="bg-gray-950 py-24 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block rounded-full bg-amber-500/10 px-3 py-1 text-xs font-black uppercase tracking-wider text-amber-400">
            Результаты работы студии
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            До и После детейлинга
          </h2>
          <p className="text-sm sm:text-base text-gray-400">
            Перетащите ползунок, чтобы увидеть трансформацию лакокрасочного покрытия после восстановительной полировки и керамической защиты в Пятигорске.
          </p>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl select-none">
            {/* Фоновое изображение «После» */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1400&q=80"
              alt="После детейлинга"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Верхнее изображение «До» (с обрезкой по слайдеру) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80"
                alt="До детейлинга"
                className="absolute inset-0 h-full w-full object-cover max-w-none"
                style={{ width: '100%', height: '100%' }}
              />
            </div>

            {/* Линия слайдера и ручка */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-amber-500 cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 text-black shadow-xl">
                <ArrowLeftRight className="h-5 w-5" />
              </div>
            </div>

            {/* Интерактивный range input поверх */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-20"
            />

            {/* Метки «ДО» и «ПОСЛЕ» */}
            <div className="absolute top-4 left-4 rounded-xl bg-black/70 px-3 py-1 font-mono text-xs font-black text-white backdrop-blur-md">
              ДО (Царапины и голограммы)
            </div>
            <div className="absolute top-4 right-4 rounded-xl bg-amber-500 px-3 py-1 font-mono text-xs font-black text-black backdrop-blur-md">
              ПОСЛЕ (Зеркальная защита)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
