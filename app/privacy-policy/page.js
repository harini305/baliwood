import privacy from '@/lib/privacy.json';
import SiteFooter from '@/components/SiteFooter';

export const metadata = { title: 'Privacy Policy | Baliwood Bingin', description: 'How Baliwood Bingin collects, uses and protects your personal information.' };

// Verbatim from baliwoodbingin.com/privacy-policy (the only complete legal page on the source).
export default function PrivacyPolicy() {
  return (
    <>
      <main className="plain-page legal">
        <a href="/" className="plain-logo" aria-label="Baliwood Bingin home">
          <img src="/images/logo-b-240.webp" alt="Baliwood Bingin" width="86" height="120" />
        </a>
        <h1>Privacy Policy</h1>
        {privacy.intro.map((p) => <p key={p}>{p}</p>)}
        {privacy.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
        <p><a className="btn btn-pool" href="/">Back to Baliwood Bingin</a></p>
      </main>
      <SiteFooter home={false} />
    </>
  );
}
