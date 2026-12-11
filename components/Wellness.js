'use client';
import { useState } from 'react';
import { WELLNESS } from '@/lib/content';
import { src, srcSet } from '@/lib/images';
import { useSite } from './SiteState';

// Expanding panels: the chosen panel opens to about half the row (click, hover on a fine
// pointer, or keyboard focus); the others keep a slim photo strip with their name.
// Below 900px it becomes an accordion of photo bars.
export default function Wellness() {
  const [open, setOpen] = useState(0);
  const { askAbout } = useSite();

  const hover = (i) => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setOpen(i);
  };

  return (
    <section id="wellness" className="screen wellness">
      <div className="wellness-inner wrap">
        <div className="split-head">
          <h2>{WELLNESS.title}</h2>
          <p>{WELLNESS.text}</p>
        </div>

        <div className="panels">
          {WELLNESS.panels.map((p, i) => {
            const on = open === i;
            return (
              <article
                key={p.id}
                className={`panel${on ? ' is-open' : ''}`}
                onMouseEnter={() => hover(i)}
              >
                <img src={src(p.img, 1280)} srcSet={srcSet(p.img)} sizes="(min-width: 900px) 55vw, 100vw" alt={p.alt} loading="lazy" decoding="async" width="1280" height="854" />
                <h3 className="panel-tab">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`panel-body-${p.id}`}
                    onClick={() => setOpen(i)}
                    onFocus={() => setOpen(i)}
                  >
                    {p.name}
                  </button>
                </h3>
                <div className="panel-body" id={`panel-body-${p.id}`} aria-hidden={!on}>
                  <p className="panel-title">{p.title}</p>
                  <p className="panel-text">{p.text}</p>
                  <ul className="chips chips-light">
                    {p.chips.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                  <button type="button" className="btn btn-sand" tabIndex={on ? 0 : -1} onClick={() => askAbout(p.topic)}>{p.cta}</button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
