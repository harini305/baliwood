'use client';
import { useEffect, useState } from 'react';
import { useSite } from './SiteState';

// Icon only. Opens the §7 enquiry. Hidden over the hero (its booking bar sits there) and from the last section on.
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  const { askAbout } = useSite();
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const hero = document.getElementById('top');
      const stay = document.getElementById('stay');
      const pastHero = hero ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.5 : true;
      const atStay = stay ? stay.getBoundingClientRect().top < window.innerHeight * 0.6 : false;
      setShow(pastHero && !atStay);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  // Opens the on-site enquiry (it composes the WhatsApp message there), never leaves the page.
  return (
    <a
      href="#stay"
      onClick={(e) => { e.preventDefault(); askAbout('Room stay'); }}
      className={`wa-float${show ? ' is-on' : ''}`}
      aria-label="Message the front desk on WhatsApp"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
      </svg>
    </a>
  );
}
