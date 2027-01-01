import { Mail, MessageCircle } from 'lucide-react';
import { COPY, Language, CATERING_OCCASIONS, MIN_CATERING_GUESTS } from '../../data/khanavaliContent';

function todayInBallari() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date());
}

interface Props {
  lang: Language;
  dishes: string[];
  catering: boolean;
  setCatering: (value: boolean) => void;
}

export function InquiryForm({ lang, dishes, catering, setCatering }: Props) {
  const t = COPY[lang];
  const subject = catering ? t.inquiryTitle : t.table;
  const field = 'mt-1.5 block w-full min-w-0 rounded-xl border border-ink-900/20 bg-cream-50 px-3 py-2.5 text-base font-normal text-ink-900 focus:border-leaf-800';

  function openDraft(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const lines: string[] = [subject + ' · ' + t.brand];
    const labels = { ...t.fields, occasion: t.occasion, venue: t.venue, time: t.time };
    for (const key of ['name', 'phone', 'occasion', 'date', 'time', 'guests', 'venue', 'details'] as const) {
      const value = key === 'occasion' && catering
        ? form.querySelector('select')!.selectedOptions[0].text
        : String(data.get(key) ?? '').trim();
      if (value) lines.push(labels[key] + ': ' + value);
    }
    if (catering && dishes.length) lines.push(t.dishes + ': ' + dishes.join(', '));
    const body = encodeURIComponent(lines.join('\n'));
    if (submitter?.getAttribute('value') === 'email') {
      window.location.href = 'mailto:sdbkhanavali@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + body;
    } else {
      window.open('https://wa.me/917411768889?text=' + body, '_blank', 'noopener,noreferrer');
    }
  }

  return (
    <form id="enquiry" aria-label={subject} onSubmit={openDraft} className="space-y-4 rounded-3xl border border-ink-900/10 bg-white p-5 text-sm font-semibold text-ink-700 shadow-md sm:p-8">
      <div className="grid grid-cols-2 gap-1 rounded-2xl bg-cream-200 p-1">
        {[true, false].map(mode => (
          <button key={String(mode)} type="button" aria-pressed={catering === mode}
            onClick={() => setCatering(mode)}
            className="rounded-xl px-2 py-3 text-sm font-bold aria-pressed:bg-leaf-800 aria-pressed:text-white">
            {mode ? t.inquiryTitle : t.table}
          </button>
        ))}
      </div>
      {catering && <p className="text-sm text-maroon-600">{t.minimum}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          {t.fields.name} *
          <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={100} className={field} />
        </label>
        <label>
          {t.fields.phone} *
          <input name="phone" type="tel" autoComplete="tel" required
            pattern="\+?(?:[\s\(\)\-]*[0-9]){7,15}[\s\)]*"
            title={t.phoneHint} maxLength={25} className={field} />
        </label>
        <label>
          {t.fields.guests} *
          <input name="guests" required type="number" inputMode="numeric" min={catering ? MIN_CATERING_GUESTS : 1} className={field} />
        </label>
        <label>
          {t.fields.date} *
          <input name="date" required type="date" min={todayInBallari()}
            onFocus={e => { e.currentTarget.min = todayInBallari(); }} className={field} />
        </label>
        <label>
          {t.time}
          <input type="time" name="time" className={field} />
        </label>
        <fieldset disabled={!catering} className={catering ? 'contents' : 'hidden'}>
            <label>
              {t.occasion} *
              <select name="occasion" className={field} required defaultValue="">
                <option value="" disabled>{t.choose}</option>
                {CATERING_OCCASIONS.map(occ => (
                  <option key={occ.id} value={occ.id}>{lang === 'en' ? occ.titleEn : occ.titleKn}</option>
                ))}
                <option value="other">{lang === 'en' ? 'Other event' : 'ಇತರ ಸಮಾರಂಭ'}</option>
              </select>
            </label>
            <label className="sm:col-span-2">
              {t.venue} *
              <input name="venue" required pattern=".*\S.*" maxLength={140} className={field} />
            </label>
        </fieldset>
      </div>
      {catering && dishes.length > 0 && (
        <p className="rounded-xl bg-leaf-100 p-3 text-leaf-800" aria-live="polite">
          <strong>{t.dishes}</strong> · {dishes.join(', ')}
        </p>
      )}
      <label className="block">
        {t.fields.details}
        <textarea name="details" rows={3} maxLength={600} className={field} placeholder={t.detailsHint} />
      </label>
      <p className="text-xs font-normal leading-relaxed">{t.inquiryHint}</p>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <button type="submit" value="whatsapp" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-leaf-800 px-3 py-3.5 font-bold text-white hover:bg-leaf-700">
          <MessageCircle className="h-4 w-4 shrink-0" />
          {t.openWhatsApp}
        </button>
        <button type="submit" value="email" className="flex flex-1 items-center justify-center gap-2 rounded-full border border-maroon-600 px-3 py-3.5 font-bold text-maroon-600 hover:bg-maroon-600 hover:text-white">
          <Mail className="h-4 w-4 shrink-0" />
          {t.openEmail}
        </button>
      </div>
    </form>
  );
}
