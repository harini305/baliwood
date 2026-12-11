import { SiteStateProvider } from '@/components/SiteState';
import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import Resort from '@/components/Resort';
import Rooms from '@/components/Rooms';
import Villa from '@/components/Villa';
import Wellness from '@/components/Wellness';
import Bingin from '@/components/Bingin';
import Stay from '@/components/Stay';
import SiteFooter from '@/components/SiteFooter';
import BookingDialog from '@/components/BookingDialog';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Motion from '@/components/Motion';

export default function Home() {
  return (
    <SiteStateProvider>
      <a className="skip" href="#resort">Skip to content</a>
      <SiteHeader />
      <main>
        <Hero />
        <Resort />
        <Rooms />
        <Villa />
        <Wellness />
        <Bingin />
        <Stay />
      </main>
      <SiteFooter />
      <BookingDialog />
      <WhatsAppFloat />
      <Motion />
    </SiteStateProvider>
  );
}
