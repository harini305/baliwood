'use client';
import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const Ctx = createContext(null);

// Shared between sections:
//  booking  the on-site booking dialog (dates, guests, room) — every Book button opens it
//  enquiry  topic pre-filled into the §7 enquiry form by "Request the villa", "Book a yoga session"…
export function SiteStateProvider({ children }) {
  const [booking, setBooking] = useState({ open: false, arrival: '', departure: '', guests: '2', room: '' });
  const [enquiry, setEnquiry] = useState({ topic: '', stamp: 0 });

  const openBooking = useCallback((opts = {}) => {
    setBooking((b) => ({ ...b, ...opts, open: true }));
  }, []);
  const closeBooking = useCallback(() => setBooking((b) => ({ ...b, open: false })), []);
  const setBookingField = useCallback((k, v) => setBooking((b) => ({ ...b, [k]: v })), []);

  // Pre-fills the enquiry topic, switches §7 to the enquiry tab and scrolls there.
  const askAbout = useCallback((topic) => {
    setEnquiry({ topic, stamp: Date.now() });
    const stay = document.getElementById('stay');
    if (stay) stay.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, []);

  const value = useMemo(
    () => ({ booking, openBooking, closeBooking, setBookingField, enquiry, askAbout }),
    [booking, openBooking, closeBooking, setBookingField, enquiry, askAbout],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useSite = () => useContext(Ctx);
