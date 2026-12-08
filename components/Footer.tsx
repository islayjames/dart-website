import Link from 'next/link';
import NextImage from 'next/image';
import { CONTACT_EMAIL } from '@/lib/site-facts';

/** Sitewide footer: brand, product, trip help, company and legal links. Server component. */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 14, color: 'var(--cream)' }}>
              <NextImage src="/images/v5/dart-logo-72.webp" alt="" width={32} height={32} style={{ borderRadius: 8, display: 'block' }} />
              <span>heydart</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.55, maxWidth: 320, color: 'var(--cream-2)' }}>
              Dart helps families plan their Walt Disney World trip for free, then stays with them in the parks.
            </p>
          </div>

          <div>
            <h4>Product</h4>
            <ul>
              <li><Link href="/how-it-works">How it works</Link></li>
              <li><Link href="/dining-mobile-order-help">Dining and experience alerts</Link></li>
              <li><Link href="/lightning-lane-help">Lightning Lane management</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/trip-pass">Trip Pass</Link></li>
              <li><Link href="/start?intent=beta&source=footer">Public beta</Link></li>
              <li><Link href="/learn">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4>For your trip</h4>
            <ul>
              <li><Link href="/guides">Guides</Link></li>
              <li><Link href="/first-time-disney-world">First time at Disney World</Link></li>
              <li><Link href="/disney-world-with-kids">Disney World with kids</Link></li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/partnerships">Partnerships</Link></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            </ul>
          </div>

          <div>
            <h4>Legal</h4>
            <ul>
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
              <li><Link href="/beta-agreement">Beta Test Agreement</Link></li>
              <li><Link href="/disclaimer">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <p className="disclaimer">
          Dart and HeyDart are not affiliated with, endorsed by, or sponsored by The Walt Disney Company or
          any of its affiliates or subsidiaries. All Disney park names, attraction names, and related marks
          are the property of their respective owners.
        </p>
        <p className="copyright">© 2026 Keepstone LLC d/b/a Dart Travel and Entertainment Services</p>
      </div>
    </footer>
  );
}
