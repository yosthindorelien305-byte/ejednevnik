import React from 'react';
import { ShieldCheck, Award, Wrench, Clock } from 'lucide-react';

const ADVANTAGES = [
  {
    title: 'Премиальная химия',
    description: 'Используем сертифицированные составы Koch Chemie, Meguiar’s и Gyeon без вреда для заводского лака.',
    icon: Award,
  },
  {
    title: 'Опытные мастера',
    description: 'Сертифицированные специалисты с опытом работы более 10 лет с премиальными марками авто.',
    icon: ShieldCheck,
  },
  {
    title: 'Студийный свет',
    description: 'Специальное профессиональное освещение выявляет даже малейшие микроповреждения и паутинку.',
    icon: Wrench,
  },
  {
    title: 'Строго по срокам',
    description: 'Гарантируем сдачу вашего автомобиля точно в оговоренное время без задержек и переносов.',
    icon: Clock,
  },
];

export function Advantages() {
  return (
    <section id="advantages" className="bg-gray-900 py-24 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block rounded-full bg-amber-500/10 px-3 py-1 text-xs font-black uppercase tracking-wider text-amber-400">
            Почему выбирают нас
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            Стандарты студии в Пятигорске
          </h2>
          <p className="text-sm sm:text-base text-gray-400">
            Мы относимся к каждому автомобилю как к произведению искусства, обеспечивая бескомпромиссное качество.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ADVANTAGES.map((adv, idx) => {
            const Icon = adv.icon;
            return (
              <div
                key={idx}
                className="rounded-3xl border border-white/10 bg-gray-950 p-6 shadow-2xl transition hover:border-amber-500/40"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-lg font-black uppercase tracking-tight text-white">
                  {adv.title}
                </h3>
                <p className="mt-2 text-xs text-gray-400 leading-relaxed">
                  {adv.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
