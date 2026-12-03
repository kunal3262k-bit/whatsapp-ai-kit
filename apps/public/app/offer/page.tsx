import type { Metadata } from 'next';
import OfferContent from '../../components/offer/OfferContent';

export const metadata: Metadata = {
  title: 'Services & Pricing',
  description:
    'AI WhatsApp receptionist for home services & trades — answers the calls and DMs you miss, qualifies the job, books the visit and alerts you. One-time setup, delivered same day.',
  alternates: { canonical: '/offer' },
};

export default function OfferPage() {
  return <OfferContent />;
}
