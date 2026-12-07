import type { Metadata } from 'next';
import Link from 'next/link';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'About Btopackage.sg | Verified BTO Renovation Packages Singapore',
    description:
      'Btopackage.sg was built by a Singapore homeowner who got burned by opaque renovation quotes. We make BTO package inclusions transparent so you can compare before you commit.',
    alternates: {
      canonical: 'https://www.btopackage.sg/about',
    },
  };
}

export default function AboutPage() {
  return (
    <main>
      <section className="w-full bg-[#1B4332] px-4 py-10">
        <div className="mx-auto w-full max-w-3xl">
          <h1
            className="text-3xl font-extrabold text-white"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            Why Btopackage.sg exists
          </h1>
          <p className="mt-3 text-base" style={{ color: 'rgba(255,255,255,0.8)' }}>
            Built by a Singapore homeowner who nearly paid $12,000 for screeding that should have
            cost $3,000.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-4 py-12 text-[#374151]">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          The story
        </h2>
        <div className="mt-4 space-y-4">
          <p>
            My daughter was born in 2024. In the middle of sleepless nights and juggling work, I
            also had to renovate our new BTO flat. I quickly realised there was almost no
            transparent information online about what a renovation package actually includes — or
            whether the price was fair.
          </p>
          <p>
            I sat through Zoom calls and in-person meetings just to get a quote, without knowing if
            the numbers were reasonable. Then one ID quoted me $12,000 for cement screeding on a
            5-room flat. The market rate is $3,000 to $4,000. I had no idea at the time — and that
            is exactly the problem.
          </p>
          <p>
            Btopackage.sg exists so that the next homeowner — especially one with a newborn, a
            toddler, and a full-time job — does not have to go through the same thing. You should
            be able to see what is included, what is not, and what a fair price looks like, before
            you WhatsApp anyone.
          </p>
          <p className="text-sm font-medium text-[#6B7280]">— Brandon, founder</p>
        </div>
      </section>


      <section className="mx-auto w-full max-w-3xl px-4 py-10 text-[#374151]">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          How Btopackage.sg works
        </h2>
        <div className="mt-4 space-y-4">
          <p>
            Btopackage.sg is free for homeowners to use. You WhatsApp firms directly — we never
            collect, store, or sell your personal contact details.
          </p>
          <p>
            We list line-by-line inclusions, exclusions, and public 2026 market benchmarks side by
            side so you can compare scopes transparently before you commit.
          </p>
        </div>
      </section>

      <footer className="bg-[#1B4332] px-4 py-8 text-sm text-[rgba(255,255,255,0.7)]">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
          <p
            className="font-bold text-white"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            BTOPACKAGE.SG
          </p>
          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              Home
            </Link>
            <Link href="/packages/3-room" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              3-Room Packages
            </Link>
            <Link href="/packages/4-room" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              4-Room Packages
            </Link>
            <Link href="/packages/5-room" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              5-Room Packages
            </Link>
            <Link href="/price-guide" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              Price Guide
            </Link>
            <Link href="/real-bto-costs" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              Real BTO Costs
            </Link>
            <Link href="/directory" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              Directory
            </Link>
            <Link href="/about" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              About
            </Link>
            <Link href="/privacy" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              Privacy
            </Link>
            <Link href="/terms" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              Terms
            </Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
