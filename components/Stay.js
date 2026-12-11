'use client';
import { useEffect, useState } from 'react';
import { CONTACT, STAY } from '@/lib/content';
import { src, srcSet } from '@/lib/images';
import AvailabilityForm from './AvailabilityForm';
import DrawnB from './DrawnB';
import { useSite } from './SiteState';

const TABS = [
  { id: 'availability', label: 'Check availability' },
  { id: 'enquiry', label: 'Send an enquiry' },
  { id: 'faq', label: 'Good to know' },
];
const WA = CONTACT.whatsapp.replace(/\D/g, '');

function Enquiry({ topic, setTopic }) {
  const [f, setF] = useState({ name: '', email: '', phone: '', dates: '', message: '' });
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const text = [
    `Hello Baliwood Bingin, I have an enquiry about: ${topic}.`,
    f.dates ? `Dates: ${f.dates}` : '',
    f.message,
    '',
    `${f.name}${f.phone ? ` · ${f.phone}` : ''}${f.email ? ` · ${f.email}` : ''}`,
  ].filter((l, i) => l || i === 3).join('\n');

  // Frontend only: the form composes the message in WhatsApp or the visitor's email app.
  const send = (e) => {
    e.preventDefault();
    const via = e.nativeEvent.submitter?.value;
    if (via === 'email') {
      location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry: ${topic}`)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
  };

  return (
    <form className="enquiry" onSubmit={send}>
      <div className="field">
        <label htmlFor="enq-topic">I am interested in</label>
        <select id="enq-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          {STAY.topics.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="enq-dates">Dates</label>
        <input id="enq-dates" type="text" placeholder="e.g. 10–14 March" value={f.dates} onChange={set('dates')} autoComplete="off" />
      </div>
      <div className="field">
        <label htmlFor="enq-name">Name</label>
        <input id="enq-name" type="text" required value={f.name} onChange={set('name')} autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="enq-email">Email address</label>
        <input id="enq-email" type="email" required value={f.email} onChange={set('email')} autoComplete="email" spellCheck="false" />
      </div>
      <div className="field">
        <label htmlFor="enq-phone">Phone number</label>
        <input id="enq-phone" type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" />
      </div>
      <div className="field field-wide">
        <label htmlFor="enq-msg">Message</label>
        <textarea id="enq-msg" rows="3" value={f.message} onChange={set('message')} />
      </div>
      <div className="btn-row field-wide">
        <button type="submit" value="whatsapp" className="btn btn-pool">Send on WhatsApp</button>
        <button type="submit" value="email" className="btn btn-outline">Send by email</button>
      </div>
    </form>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {STAY.faq.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q} className={`faq-item${on ? ' is-open' : ''}`}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                {f.q}
                <span className="faq-sign" aria-hidden="true" />
              </button>
            </h3>
            <div className="faq-a" id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
              <div>{f.a.map((p) => <p key={p}>{p}</p>)}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Stay() {
  const [tab, setTab] = useState(0);
  const [topic, setTopic] = useState(STAY.topics[0]);
  const { enquiry } = useSite();

  // "Request the villa", "Book a yoga session"… land here with the topic chosen.
  useEffect(() => {
    if (!enquiry.stamp) return;
    if (STAY.topics.includes(enquiry.topic)) setTopic(enquiry.topic);
    setTab(1);
  }, [enquiry]);

  const onKey = (e) => {
    let k = null;
    if (e.key === 'ArrowRight') k = (tab + 1) % TABS.length;
    if (e.key === 'ArrowLeft') k = (tab - 1 + TABS.length) % TABS.length;
    if (k === null) return;
    e.preventDefault();
    setTab(k);
    document.getElementById(`stay-tab-${TABS[k].id}`)?.focus();
  };

  return (
    <section id="stay" className="screen stay">
      <div className="stay-grid">
        <aside className="stay-panel">
          <div className="stay-photo notch-br">
            <img src={src('stay-entrance', 1280)} srcSet={srcSet('stay-entrance')} sizes="(min-width: 900px) 38vw, 100vw" alt="The entrance to Baliwood Bingin on Jl. Ancak Sari" loading="lazy" decoding="async" width="1280" height="854" />
          </div>
          <div className="stay-contact">
            <DrawnB className="stay-b" />
            <div>
              <h2>{STAY.title}</h2>
              <address>
                <span>{CONTACT.address}</span>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phoneLabel} {CONTACT.phone}</a>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                <span>{CONTACT.hours}</span>
              </address>
            </div>
          </div>
        </aside>

        <div className="stay-main">
          <div className="tabs tabs-dark" role="tablist" aria-label="Plan your stay" onKeyDown={onKey}>
            {TABS.map((t, i) => (
              <button
                key={t.id}
                id={`stay-tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={tab === i}
                aria-controls={`stay-panel-${t.id}`}
                tabIndex={tab === i ? 0 : -1}
                onClick={() => setTab(i)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div id="stay-panel-availability" role="tabpanel" aria-labelledby="stay-tab-availability" hidden={tab !== 0} className="stay-tabpanel">
            <p className="stay-rate">{STAY.bestRate}</p>
            <AvailabilityForm variant="panel" />
            <div className="offers">
              {STAY.offers.map((o) => (
                <div key={o.title} className="offer">
                  <img src={src(o.img, 800)} alt={o.alt} loading="lazy" decoding="async" width="800" height="533" />
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                  {o.list && <ul>{o.list.map((l) => <li key={l}>{l}</li>)}</ul>}
                </div>
              ))}
            </div>
          </div>

          <div id="stay-panel-enquiry" role="tabpanel" aria-labelledby="stay-tab-enquiry" hidden={tab !== 1} className="stay-tabpanel">
            <Enquiry topic={topic} setTopic={setTopic} />
          </div>

          <div id="stay-panel-faq" role="tabpanel" aria-labelledby="stay-tab-faq" hidden={tab !== 2} className="stay-tabpanel">
            <Faq />
          </div>
        </div>
      </div>
    </section>
  );
}
