'use client';

import React, { useState } from 'react';
import { Shield, PhoneCall, Menu, X, MapPin } from 'lucide-react';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-gray-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <span className="text-base font-black tracking-wider text-white uppercase">
              BLACKVEX
            </span>
            <span className="block text-[10px] font-bold text-amber-400 uppercase tracking-widest">
              Пятигорск
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-wider text-gray-300">
          <button onClick={() => scrollToSection('services')} className="transition hover:text-amber-400">
            Услуги и сроки
          </button>
          <button onClick={() => scrollToSection('gallery')} className="transition hover:text-amber-400">
            До / После
          </button>
          <button onClick={() => scrollToSection('advantages')} className="transition hover:text-amber-400">
            Преимущества
          </button>
          <button onClick={() => scrollToSection('contacts')} className="transition hover:text-amber-400">
            Контакты
          </button>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
            <MapPin className="h-3.5 w-3.5 text-amber-400" />
            <span>г. Пятигорск</span>
          </div>
          <a
            href="tel:+78793234567"
            className="flex items-center gap-2 text-xs font-mono font-bold text-white hover:text-amber-400 transition"
          >
            <PhoneCall className="h-4 w-4 text-amber-400" />
            +7 (8793) 23-45-67
          </a>
          <button
            onClick={() => scrollToSection('booking')}
            className="rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-black tracking-wider text-black uppercase shadow-lg shadow-amber-500/20 transition hover:bg-amber-400 active:scale-95"
          >
            Записаться
          </button>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex md:hidden h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-gray-300 hover:text-white"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-b border-white/10 bg-gray-900 px-4 py-6 space-y-4 shadow-2xl animate-in fade-in">
          <div className="flex items-center gap-2 text-xs text-amber-400 font-bold">
            <MapPin className="h-4 w-4" />
            <span>г. Пятигорск, ул. Ермолова, 30</span>
          </div>
          <button
            onClick={() => scrollToSection('services')}
            className="block w-full text-left text-sm font-bold uppercase text-gray-200"
          >
            Услуги и сроки
          </button>
          <button
            onClick={() => scrollToSection('gallery')}
            className="block w-full text-left text-sm font-bold uppercase text-gray-200"
          >
            До / После
          </button>
          <button
            onClick={() => scrollToSection('advantages')}
            className="block w-full text-left text-sm font-bold uppercase text-gray-200"
          >
            Преимущества
          </button>
          <button
            onClick={() => scrollToSection('contacts')}
            className="block w-full text-left text-sm font-bold uppercase text-gray-200"
          >
            Контакты
          </button>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <MapPin className="h-4 w-4 text-amber-400" />
              <span>г. Пятигорск, Черкесское шоссе, 15</span>
            </div>
            <a
              href="tel:+78793234567"
              className="flex items-center gap-2 text-sm font-mono font-bold text-amber-400"
            >
              <PhoneCall className="h-4 w-4" />
              +7 (8793) 23-45-67
            </a>
            <button
              onClick={() => scrollToSection('booking')}
              className="w-full rounded-xl bg-amber-500 py-3 text-xs font-black tracking-wider text-black uppercase"
            >
              Записаться на услугу
            </button>
          </div>
        </div>
      )}
    </header>
  );
}