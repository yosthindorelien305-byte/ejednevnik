'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, Loader2, Calendar, Clock, Sparkles } from 'lucide-react';

export function BookingForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carModel, setCarModel] = useState('');
  const [service, setService] = useState('Детейлинг-мойка');
  const [preferredDate, setPreferredDate] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Определение ориентировочных сроков по выбранной услуге
  const getEstimatedDuration = (s: string) => {
    if (s.includes('мойка')) return '2–3 часа';
    if (s.includes('полировка')) return '2–3 дня';
    if (s.includes('Керамик')) return '1–2 дня';
    if (s.includes('пленк')) return '3–5 дней';
    return '1–2 дня';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  return (
    <section id="booking" className="bg-gray-950 py-24 border-t border-white/10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-gray-900 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          {/* Фоновое свечение */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"
          />

          <div className="text-center space-y-4 relative">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-amber-400">
              <Sparkles className="h-3.5 w-3.5" />
              Пятигорск · Запись на услуги
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
              Забронируйте визит в студию
            </h2>
            <p className="text-sm text-gray-400 max-w-xl mx-auto">
              Оставьте заявку, и наш мастер свяжется с вами в течение 10 минут для уточнения точных сроков выполнения работ и подтверждения времени визита.
            </p>
          </div>

          {isSuccess ? (
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 p-8 text-center animate-in fade-in">
              <CheckCircle2 className="h-12 w-12 text-amber-400 animate-bounce" />
              <h3 className="mt-4 text-lg font-black uppercase text-white">
                Заявка успешно принята!
              </h3>
              <p className="mt-2 text-xs text-gray-300 max-w-sm">
                Спасибо, {name}! Мы получили вашу заявку на обслуживание автомобиля {carModel} в Пятигорске (<strong className="text-amber-400">{service}</strong>). Перезваниваем для согласования точных сроков.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-black/40 px-4 py-2 font-mono text-xs text-amber-300 border border-amber-500/20">
                <Clock className="h-4 w-4 text-amber-400" />
                <span>Ориентировочный срок: {getEstimatedDuration(service)}</span>
              </div>
              <button
                onClick={() => setIsSuccess(false)}
                className="mt-6 rounded-xl bg-amber-500 px-6 py-2.5 text-xs font-black text-black uppercase transition hover:bg-amber-400"
              >
                Отправить еще заявку
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4 relative">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">
                    Ваше имя
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Александр"
                    className="w-full rounded-2xl border border-white/10 bg-gray-950 px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">
                    Номер телефона
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 (988) 000-00-00"
                    className="w-full rounded-2xl border border-white/10 bg-gray-950 px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">
                    Марка и модель авто
                  </label>
                  <input
                    type="text"
                    required
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    placeholder="BMW X5 / Kia K5"
                    className="w-full rounded-2xl border border-white/10 bg-gray-950 px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">
                    Желаемая услуга
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-gray-950 px-4 py-3 text-sm text-white focus:border-amber-500 focus:outline-none"
                  >
                    <option value="Детейлинг-мойка">Детейлинг-мойка (2-3 часа)</option>
                    <option value="Восстановительная полировка">Восстановительная полировка (2-3 дня)</option>
                    <option value="Керамическое покрытие">Керамическое покрытие (1-2 дня)</option>
                    <option value="Бронирование пленкой PPF">Бронирование пленкой PPF (3-5 дней)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">
                  Желаемая дата визита
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-gray-950 px-4 py-3 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-400">
                  Комментарий или пожелания
                </label>
                <textarea
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Например: убрать царапину на капоте, уточнить точное время..."
                  className="w-full rounded-2xl border border-white/10 bg-gray-950 px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-amber-500 focus:outline-none resize-none"
                />
              </div>

              {/* Подсказка сроков в реальном времени */}
              <div className="flex items-center gap-2.5 rounded-2xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-xs text-amber-300">
                <Clock className="h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  Уточненный срок выполнения для выбранной услуги («{service}»): <strong className="text-white font-mono font-black">{getEstimatedDuration(service)}</strong>
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 py-4 text-xs font-black tracking-wider text-black uppercase shadow-xl shadow-amber-500/20 transition hover:bg-amber-400 active:scale-[0.98] disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-black" />
                    <span>Отправка заявки...</span>
                  </>
                ) : (
                  <>
                    <Calendar className="h-4 w-4" />
                    <span>Записаться в студию Пятигорска</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}