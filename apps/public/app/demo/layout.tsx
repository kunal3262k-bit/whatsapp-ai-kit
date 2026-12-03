import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Live Demo',
  description:
    'Try a real working AI WhatsApp assistant — pick a trade and chat. Watch the lead fill in live: greeting, qualification questions, FAQs and instant hand-off to the owner.',
  alternates: { canonical: '/demo' },
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
