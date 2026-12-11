import { CONTACT } from '@/lib/content';

export const SOCIAL_ICONS = {
  ig: <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />,
  fb: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8Z" />,
};

export default function SiteFooter({ home = true }) {
  const base = home ? '' : '/';
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-inner wrap">
        <a href={`${base}#top`} className="footer-mark" aria-label="Back to top">
          <img src="/images/logo-b-120.webp" alt="" width="29" height="40" loading="lazy" decoding="async" />
        </a>
        <p className="footer-contacts">
          <span>{CONTACT.address}</span>
          <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
        <div className="footer-end">
          <div className="footer-social">
            <a href={CONTACT.instagram} target="_blank" rel="noopener" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">{SOCIAL_ICONS.ig}</svg>
            </a>
            <a href={CONTACT.facebook} target="_blank" rel="noopener" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">{SOCIAL_ICONS.fb}</svg>
            </a>
          </div>
          <p className="footer-copy">
            <a href="/privacy-policy">Privacy policy</a>
            <span>{CONTACT.copyright}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
