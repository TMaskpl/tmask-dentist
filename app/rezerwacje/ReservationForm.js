'use client'

import { useState } from 'react'

const SERVICES = [
  'Przegląd stomatologiczny',
  'Skaling i piaskowanie',
  'Wybielanie zębów',
  'Leczenie próchnicy',
  'Leczenie kanałowe',
  'Ortodoncja',
  'Implanty zębowe',
  'Proteza zębowa',
  'Ekstrakcja zęba',
  'Licówki / bonding',
  'Inne',
]

const inputClass =
  'w-full font-sans text-sm text-teal-900 bg-cream-50 border border-cream-200 rounded-xl px-4 py-3 focus:outline-none focus:border-teal-400 focus:bg-white transition-all duration-150 placeholder:text-teal-300'

const labelClass = 'block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-teal-600 mb-2'

export default function ReservationForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', date: '', message: '' })
  const [done, setDone] = useState(false)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setDone(true)
  }

  if (done) {
    return (
      <div className="bg-white rounded-2xl p-12 border border-cream-200 text-center">
        <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="font-serif text-3xl text-teal-900 mb-3">Dziękujemy!</h2>
        <p className="font-sans text-sm text-teal-500 leading-relaxed max-w-xs mx-auto">
          Twoja prośba o wizytę została wysłana. Skontaktujemy się w ciągu 24 godzin, by potwierdzić termin.
        </p>
        <button
          onClick={() => { setDone(false); setForm({ name: '', phone: '', email: '', service: '', date: '', message: '' }) }}
          className="mt-8 font-sans text-sm font-medium text-teal-600 underline underline-offset-4 hover:text-teal-800 transition-colors"
        >
          Nowa rezerwacja
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="bg-white rounded-2xl p-8 border border-cream-200">
      <h2 className="font-serif text-2xl text-teal-900 mb-8">Formularz rezerwacji</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label className={labelClass}>Imię i nazwisko *</label>
          <input type="text" required placeholder="Jan Kowalski" value={form.name} onChange={set('name')} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Telefon *</label>
          <input type="tel" required placeholder="+48 123 456 789" value={form.phone} onChange={set('phone')} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Email</label>
          <input type="email" placeholder="jan@example.com" value={form.email} onChange={set('email')} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Preferowana data</label>
          <input
            type="date"
            value={form.date}
            onChange={set('date')}
            min={new Date().toISOString().split('T')[0]}
            className={inputClass}
          />
        </div>
      </div>

      <div className="mb-6">
        <label className={labelClass}>Rodzaj usługi *</label>
        <select required value={form.service} onChange={set('service')} className={inputClass}>
          <option value="">Wybierz usługę...</option>
          {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="mb-8">
        <label className={labelClass}>Dodatkowe informacje</label>
        <textarea
          rows={4}
          placeholder="Opisz swój problem lub zadaj pytanie..."
          value={form.message}
          onChange={set('message')}
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-teal-700 hover:bg-teal-600 text-white font-sans font-semibold text-sm py-4 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-teal-700/20"
      >
        Wyślij prośbę o wizytę
      </button>
      <p className="font-sans text-xs text-teal-400 text-center mt-4">
        Pola oznaczone * są wymagane. Odpowiemy w ciągu 24 godzin.
      </p>
    </form>
  )
}
