import Link from 'next/link';

export default function GuideFooter() {
  return (
    <footer className="bg-[#1B4332] px-4 py-10 text-sm">
      <div className="mx-auto w-full max-w-5xl">
        <p
          className="mb-5 text-base font-bold text-white"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          BTOPACKAGE.SG
        </p>
        <nav aria-label="Footer navigation" className="mb-5 flex flex-wrap gap-x-6 gap-y-3">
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
          <Link href="/ocs-guide" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
            OCS-In vs OCS-Out
          </Link>
          <Link href="/bto-defect-check" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
            BTO Defect Checklist
          </Link>
          <Link href="/electrical-cost" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
            Electrical Cost Planner
          </Link>
          <Link href="/bto-renovation-timeline" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
            Renovation Timeline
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
        <div className="border-t border-[rgba(255,255,255,0.15)] pt-5">
          <p className="text-xs text-[rgba(255,255,255,0.5)]">
            © 2026 Btopackage.sg · Independent Singapore BTO renovation directory
          </p>
        </div>
      </div>
    </footer>
  );
}
