import React from 'react';
import { Shield, Sparkles, Droplets, CheckCircle2, ArrowRight, Clock } from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  price: string;
  duration: string;
  description: string;
  features: string[];
  icon: React.ComponentType<{ className?: string }>;
  popular?: boolean;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'wash',
    title: 'Детейлинг-мойка',
    price: 'от 3 500 ₽',
    duration: '2-3 часа',
    description: 'Трехфазная безопасная мойка кузова с очисткой дисков от колодочной пыли, продувкой и консервацией.',
    features: ['Безопасная химия', 'Очистка дисков и резины', 'Турбосушка сжатым воздухом'],
    icon: Droplets,
  },
  {
    id: 'polish',
    title: 'Восстановительная полировка',
    price: 'от 25 000 ₽',
    duration: '2-3 дня',
    description: 'Глубокая многоэтапная полировка кузова для удаления царапин, паутинки и возвращения зеркального блеска.',
    features: ['Удаление до 95% царапин', 'Защитный воск в подарок', 'Контроль толщины ЛКП микрометром'],
    icon: Sparkles,
    popular: true,
  },
  {
    id: 'ceramic',
    title: 'Керамическое покрытие',
    price: 'от 30 000 ₽',
    duration: '1-2 дня',
    description: 'Нанесение многослойной нанокерамики для супер-гидрофобного эффекта, солей и защиты от выгорания.',
    features: ['Супер-гидрофоб и грязеотталкивание', 'Глубокий насыщенный цвет', 'Срок службы от 2 лет'],
    icon: Shield,
  },
  {
    id: 'ppf',
    title: 'Бронирование пленкой PPF',
    price: 'от 90 000 ₽',
    duration: '3-5 дней',
    description: 'Оклейка зоны риска или всего кузова премиальным полиуретаном с самовосстановлением от сколов.',
    features: ['Защита от гравия и пескоструя', 'Самозаживление царапин', 'Гарантия 5 лет'],
    icon: Shield,
    popular: true,
  },
];

export function Services() {
  return (
    <section id="services" className="bg-gray-900 py-24 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block rounded-full bg-amber-500/10 px-3 py-1 text-xs font-black uppercase tracking-wider text-amber-400">
            Наши услуги и сроки выполнения
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            Профессиональный уход в Пятигорске
          </h2>
          <p className="text-sm sm:text-base text-gray-400">
            Четкие сроки выполнения без задержек. Используем сертифицированное оборудование, оригинальные составы Koch Chemie, Meguiar’s и премиальные пленки SunTek в Пятигорске.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                className={`relative flex flex-col justify-between rounded-3xl border bg-gray-950 p-6 shadow-2xl transition hover:border-amber-500/50 ${
                  s.popular ? 'border-amber-500/40 ring-2 ring-amber-500/20' : 'border-white/10'
                }`}
              >
                {s.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-amber-500 px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-black">
                    Популярное
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-xl">
                      <Clock className="h-3.5 w-3.5" />
                      {s.duration}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-black uppercase tracking-tight text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-xs text-gray-400 leading-relaxed">
                    {s.description}
                  </p>

                  <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
                    {s.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] font-bold text-gray-400 uppercase">Стоимость</span>
                    <span className="font-mono text-lg font-black text-amber-400">{s.price}</span>
                  </div>
                  <a
                    href="#booking"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-amber-400 transition hover:bg-amber-500 hover:text-black"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}