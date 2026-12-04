import React from 'react';
import { Shield, MapPin, Phone, Mail, Instagram, MessageCircle, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contacts" className="bg-gray-950 border-t border-white/10 py-16 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <span className="text-base font-black tracking-wider text-white uppercase">
                  BLACKVEX
                </span>
                <span className="block text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                  Detailing Studio Pyatigorsk
                </span>
              </div>
            </div>
            <p className="text-xs max-w-sm leading-relaxed text-gray-400">
              Профессиональная студия детейлинга премиум-класса в Пятигорске. Защита, уход, полировка и безупречный внешний вид вашего автомобиля со строгим соблюдением сроков.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              Контакты
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-400" />
                <a href="tel:+79886543210" className="hover:text-white">+7 (988) 654-32-10</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-400" />
                <a href="mailto:info@blackvex-kmv.ru" className="hover:text-white">info@blackvex-kmv.ru</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <span>г. Пятигорск, Черкесское шоссе, 15</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              Режим работы
            </h4>
            <div className="flex items-center gap-2 text-xs text-gray-300">
              <Clock className="h-4 w-4 text-amber-400 shrink-0" />
              <span>Ежедневно с 09:00 до 20:00</span>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-gray-300 hover:bg-amber-500 hover:text-black transition"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-gray-300 hover:bg-amber-500 hover:text-black transition"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© 2026 BLACKVEX Detailing Studio Pyatigorsk. Все права защищены.</p>
          <p className="mt-2 sm:mt-0 font-mono">Automotive Detailing Pyatigorsk</p>
        </div>
      </div>
    </footer>
  );
}
