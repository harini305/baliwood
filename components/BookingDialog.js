'use client';
import { useEffect, useRef, useState } from 'react';
import { BOOKING, CONTACT, STAY } from '@/lib/content';
import { useSite } from './SiteState';
import AvailabilityForm from './AvailabilityForm';

const WA = CONTACT.whatsapp.replace(/\D/g, '');

function engineUrl({ arrival, departure, guests }) {
  return BOOKING.availabilityUrlTemplate
    .replace('{adults}', encodeURIComponent(guests || '2'))
    .replace('{in}', encodeURIComponent(arrival))
    .replace('{out}', encodeURIComponent(departure))
    + `&promocode=${BOOKING.promo}`;
}

const nice = (s) => (s ? new Date(`${s}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '');

// The on-site booking window. Every Book button opens this; nothing opens a new tab.
// SiteMinder only allows framing from baliwoodbingin.com (CSP frame-ancestors), so the live
// engine loads inside the dialog on that domain. Anywhere else (previews, localhost) the
// dialog sends the same dates as a WhatsApp or email availability request instead.
export default function BookingDialog() {
  const { booking, closeBooking, openBooking } = useSite();
  const ref = useRef(null);
  const [canFrame, setCanFrame] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const h = location.hostname;
    setCanFrame(h === 'baliwoodbingin.com' || h.endsWith('.baliwoodbingin.com'));
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (booking.open && !d.open) {
      setSearched(Boolean(booking.searched && booking.arrival && booking.departure));
      d.showModal();
      document.documentElement.classList.add('dialog-open');
    }
    if (!booking.open && d.open) d.close();
  }, [booking.open, booking.searched, booking.arrival, booking.departure]);

  const onClose = () => {
    document.documentElement.classList.remove('dialog-open');
    openBooking({ searched: false });
    closeBooking();
  };

  const ready = searched && booking.arrival && booking.departure;
  const msg = [
    'Hello Baliwood Bingin, I would like to check availability.',
    `Arrival: ${nice(booking.arrival)}`,
    `Departure: ${nice(booking.departure)}`,
    `Guests: ${booking.guests}`,
    booking.room ? `Room: ${booking.room}` : '',
  ].filter(Boolean).join('\n');

  return (
    <dialog ref={ref} className="booking-dialog" aria-labelledby="booking-title" onClose={onClose} onCancel={onClose}>
      <div className="bd-head">
        <div>
          <h2 id="booking-title">{booking.room ? `Book the ${booking.room.toLowerCase()}` : 'Check availability'}</h2>
          <p className="bd-rate">{STAY.bestRate}</p>
        </div>
        <button type="button" className="bd-close" onClick={() => ref.current?.close()} aria-label="Close booking window">Close</button>
      </div>

      <AvailabilityForm variant="dialog" onSearch={() => setSearched(true)} />

      {ready && canFrame && (
        <iframe className="bd-engine" title="Baliwood Bingin booking engine" src={engineUrl(booking)} loading="lazy" />
      )}

      {ready && !canFrame && (
        <div className="bd-fallback">
          <p>
            Your dates: <strong>{nice(booking.arrival)}</strong> to <strong>{nice(booking.departure)}</strong>, {booking.guests} {booking.guests === '1' ? 'guest' : 'guests'}.
            {' '}Send them to our front desk and we will confirm availability and the best direct rate.
          </p>
          <div className="btn-row">
            <a className="btn btn-pool" href={`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener">Send on WhatsApp</a>
            <a className="btn btn-outline" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Availability request')}&body=${encodeURIComponent(msg)}`}>Send by email</a>
          </div>
          <p className="bd-note">Front desk {CONTACT.phone} · {CONTACT.hours}</p>
        </div>
      )}

      {!ready && (
        <p className="bd-hint">Choose your arrival and departure dates to see availability.</p>
      )}
    </dialog>
  );
}
