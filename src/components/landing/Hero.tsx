import React from 'react';
import { ShieldCheck, Sparkles, ArrowRight, Star, Clock, MapPin } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gray-950 py-20 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5">
              <MapPin className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                Премиальный детейлинг в Пятигорске
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
              Безупречный блеск <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">
                и защита вашего авто
              </span>
            </h1>

            <p className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base text-gray-400 leading-relaxed">
              Профессиональная детальная мойка, полировка премиальными пастами, нанокерамика и бронирование полиуретановой пленкой PPF в Пятигорске с гарантией качества. Точное соблюдение сроков выполнения.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#booking"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-8 py-4 text-xs font-black tracking-wider text-black uppercase shadow-xl shadow-amber-500/20 transition hover:bg-amber-400 active:scale-95"
              >
                <span>Записаться с формой</span>
                <ArrowRight className="h-4 w-4 stroke-[3]" />
              </a>
              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-xs font-black tracking-wider text-white uppercase transition hover:bg-white/10 active:scale-95"
              >
                Узнать сроки и цены
              </a>
            </div>

            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-black text-amber-400">10+</p>
                <p className="text-[11px] text-gray-400 uppercase">Лет в детейлинге</p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-black text-white">2,800+</p>
                <p className="text-[11px] text-gray-400 uppercase">Авто в КМВ</p>
              </div>
              <div>
                <div className="flex items-center justify-center lg:justify-start gap-1 text-amber-400">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="font-mono text-xl font-black text-white">5.0</span>
                </div>
                <p className="text-[11px] text-gray-400 uppercase">Рейтинг студии</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-white/10 bg-gray-900 p-3 shadow-2xl">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-950">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80"
                  alt="Детейлинг суперкара в Пятигорске"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-amber-400 backdrop-blur-md">
                    <ShieldCheck className="h-4 w-4" />
                    Премиум химия Koch & Gyeon
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-1 font-mono text-xs font-bold text-amber-300">
                    <Clock className="h-3.5 w-3.5" />
                    Точно в срок
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}