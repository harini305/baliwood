import { BINGIN } from '@/lib/content';
import { src, srcSet } from '@/lib/images';
import ReviewStack from './ReviewStack';

export default function Bingin() {
  return (
    <section id="bingin" className="screen bingin">
      <div className="bingin-grid wrap">
        <ul className="mosaic" aria-label="Around Bingin and Uluwatu">
          {BINGIN.tiles.map((t) => (
            <li key={t.img} className="tile">
              <figure>
                <div className="tile-img">
                  <img src={src(t.img, 720)} srcSet={srcSet(t.img)} sizes="(min-width: 900px) 18vw, 45vw" alt={t.alt} style={{ objectPosition: t.pos }} loading="lazy" decoding="async" width="720" height="480" />
                </div>
                <figcaption>{t.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="bingin-text">
          <h2>{BINGIN.title}</h2>
          <p>{BINGIN.text}</p>
          <p className="bingin-note">{BINGIN.note}</p>
          <ReviewStack reviews={BINGIN.reviews} />
        </div>
      </div>
    </section>
  );
}
