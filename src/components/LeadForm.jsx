// LeadForm island — порт с site/site.js §5 (валідація + demo-success #formOk + fetch-хук).
// Монтується на #leadFormRoot (Contacts.astro) з client:visible.
// Тексти — t('form.*', lang) зі словників src/i18n (імпортом, НЕ fetch).
// Endpoint не вигадуємо: за замовчуванням '' → demo-success (як у MVP site.js);
// коли CLU дасть реальний ендпоінт — передати prop endpoint={...}.
import { useRef, useState } from 'react';
import { t } from '../i18n';

// регулярки — на рівні модуля (js-hoist-regexp)
const TG_RE = /^@?[A-Za-z0-9_]{5,32}$/;
const PHONE_RE = /^[+\d][\d\s()-]*$/;
const ERR_STYLE = { color: '#E5484D', fontSize: '12.5px', fontWeight: 600, margin: '6px 0 0' };

// правила 1:1 з site.js: ім'я обов'язкове; контакт = @нік 5–32 [A-Za-z0-9_] АБО
// телефон 7–15 цифр (тільки +цифри/пробіли/дужки/дефіс). Повертає першу помилку.
function validate(name, tg) {
  if (!name.trim()) return { field: 'name', key: 'form.err.name' };
  const v = tg.trim();
  const digits = v.replace(/\D/g, '');
  const ok = TG_RE.test(v) || (PHONE_RE.test(v) && digits.length >= 7 && digits.length <= 15);
  return ok ? null : { field: 'tg', key: 'form.err.telegram' };
}

export default function LeadForm({ lang = 'en', endpoint = '' }) {
  const [name, setName] = useState('');
  const [tg, setTg] = useState('');
  const [task, setTask] = useState('');
  const [error, setError] = useState(null); // {field, key} — послідовно, як site.js
  const [status, setStatus] = useState('idle'); // idle|sending|ok|error
  const nameRef = useRef(null);
  const tgRef = useRef(null);

  // derived-значення рендера — без useEffect
  const sending = status === 'sending';
  const nameBad = error && error.field === 'name' ? error.key : null;
  const tgBad = error && error.field === 'tg' ? error.key : null;

  const onChange = (setter, field) => (e) => {
    setter(e.target.value);
    if (error && error.field === field) setError(null); // очищення при вводі (як site.js)
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const bad = validate(name, tg);
    setError(bad);
    if (bad) {
      (bad.field === 'name' ? nameRef : tgRef).current?.focus();
      return;
    }
    setStatus('sending');
    if (endpoint) {
      // HOOK(backend): POST JSON {name, telegram, task} — як у контракті BRIEF
      try {
        const r = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(), telegram: tg.trim(), task: task.trim(),
            source: 'astro:lead', ts: Date.now(),
          }),
        });
        if (!r.ok) throw new Error('HTTP ' + r.status);
      } catch (err) {
        console.warn('[LeadForm] endpoint send failed:', err);
        setStatus('error');
        return;
      }
    }
    setStatus('ok');
    setName(''); setTg(''); setTask('');
  };

  return (
    <form className="form rv in" id="leadForm" noValidate onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="fName">{t('form.name.label', lang)}</label>
        <input
          id="fName" ref={nameRef} name="name" type="text" autoComplete="name"
          placeholder={t('form.name.placeholder', lang)} required
          aria-invalid={nameBad ? 'true' : 'false'}
          aria-describedby={nameBad ? 'fName-err' : undefined}
          style={{ borderColor: nameBad ? '#E5484D' : '' }}
          value={name} onChange={onChange(setName, 'name')}
        />
        {nameBad ? <p className="form-err" id="fName-err" role="alert" aria-live="polite"
          data-err-for="fName" data-err-key={nameBad} style={ERR_STYLE}>{t(nameBad, lang)}</p> : null}
      </div>
      <div className="field">
        <label htmlFor="fTg">{t('form.telegram.label', lang)}</label>
        <input
          id="fTg" ref={tgRef} name="telegram" type="text" autoComplete="off"
          placeholder={t('form.telegram.placeholder', lang)} required
          aria-invalid={tgBad ? 'true' : 'false'}
          aria-describedby={tgBad ? 'fTg-err' : undefined}
          style={{ borderColor: tgBad ? '#E5484D' : '' }}
          value={tg} onChange={onChange(setTg, 'tg')}
        />
        {tgBad ? <p className="form-err" id="fTg-err" role="alert" aria-live="polite"
          data-err-for="fTg" data-err-key={tgBad} style={ERR_STYLE}>{t(tgBad, lang)}</p> : null}
      </div>
      <div className="field">
        <label htmlFor="fTask">{t('form.task.label', lang)}</label>
        <textarea id="fTask" name="task" placeholder={t('form.task.placeholder', lang)}
          value={task} onChange={onChange(setTask, 'task')} />
      </div>
      <button className="btn btn-quiet" type="submit" disabled={sending}>
        {sending ? '…' : t('form.submit', lang)}
      </button>
      <p className="form-alt">{t('form.alt', lang)}</p>
      {status === 'error' ? (
        <p className="form-err" role="alert" style={ERR_STYLE}>{t('form.err.submit', lang)}</p>
      ) : null}
      <p className={status === 'ok' ? 'form-ok show' : 'form-ok'} id="formOk" role="status">
        {t('form.success', lang)}
      </p>
    </form>
  );
}
