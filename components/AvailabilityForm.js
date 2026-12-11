'use client';
import { useEffect, useState } from 'react';
import { useSite } from './SiteState';

const iso = (d) => d.toISOString().slice(0, 10);
const addDays = (s, n) => { const d = new Date(`${s}T12:00:00`); d.setDate(d.getDate() + n); return iso(d); };

// Arrival · Departure · Guests. The values live in the shared booking state, so the hero bar,
// the §7 tab and the booking dialog always show the same dates.
// variant: 'bar' (hero, glass), 'panel' (§7 tab), 'dialog' (inside the booking dialog)
export default function AvailabilityForm({ variant = 'panel', onSearch }) {
  const { booking, setBookingField, openBooking } = useSite();
  const [today, setToday] = useState('');
  useEffect(() => { setToday(iso(new Date())); }, []);

  const minDeparture = booking.arrival ? addDays(booking.arrival, 1) : today;
  const id = (k) => `${variant}-${k}`;

  const submit = (e) => {
    e.preventDefault();
    if (booking.departure && booking.arrival && booking.departure <= booking.arrival) {
      setBookingField('departure', addDays(booking.arrival, 1));
    }
    if (onSearch) onSearch();
    else openBooking({ searched: true });
  };

  return (
    <form className={`avail avail-${variant}`} onSubmit={submit} aria-label="Check availability">
      <div className="field">
        <label htmlFor={id('arrival')}>Arrival date</label>
        <input
          id={id('arrival')}
          type="date"
          required
          min={today || undefined}
          value={booking.arrival}
          onChange={(e) => {
            setBookingField('arrival', e.target.value);
            if (booking.departure && booking.departure <= e.target.value) setBookingField('departure', addDays(e.target.value, 1));
          }}
        />
      </div>
      <div className="field">
        <label htmlFor={id('departure')}>Departure date</label>
        <input
          id={id('departure')}
          type="date"
          required
          min={minDeparture || undefined}
          value={booking.departure}
          onChange={(e) => setBookingField('departure', e.target.value)}
        />
      </div>
      <div className="field field-guests">
        <label htmlFor={id('guests')}>Guests</label>
        <select id={id('guests')} value={booking.guests} onChange={(e) => setBookingField('guests', e.target.value)}>
          {Array.from({ length: 30 }, (_, i) => String(i + 1)).map((n) => (
            <option key={n} value={n}>{n} {n === '1' ? 'guest' : 'guests'}</option>
          ))}
        </select>
      </div>
      <button type="submit" className={`btn ${variant === 'bar' ? 'btn-sand' : 'btn-pool'}`}>Check availability</button>
    </form>
  );
}
