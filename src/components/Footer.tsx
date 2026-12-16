import Link from 'next/link';
import { family } from '@/data/family';

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-gray-500 hover:text-gray-300 transition-colors text-sm">
    {children}
  </Link>
);

const ExternalFooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-300 transition-colors text-sm">
    {children}
  </a>
);

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink mt-16">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">

          <div className="col-span-2 md:col-span-1">
            <div className="text-xl font-bold text-white mb-2">
              i<span className="text-orange-500">Fly</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Dreamcast emulator for iPhone, iPad, and Apple TV.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">App</h3>
            <div className="flex flex-col gap-2">
              <FooterLink href="/downloads/">Downloads</FooterLink>
              <FooterLink href="/sources/">Sources</FooterLink>
              <FooterLink href="/testflight/">TestFlight Beta</FooterLink>
              <FooterLink href="/features/">Features</FooterLink>
              <FooterLink href="/guide/">Guide</FooterLink>
              <FooterLink href="/compare/">Compare</FooterLink>
              <FooterLink href="/blog/">Blog</FooterLink>
              <FooterLink href="/about/">About</FooterLink>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Support</h3>
            <div className="flex flex-col gap-2">
              <FooterLink href="/support/">FAQ &amp; Help</FooterLink>
              <FooterLink href="/guide/faq/">Import FAQ</FooterLink>
              <FooterLink href="/controllers/">Controllers</FooterLink>
              <FooterLink href="/donate/">Donate</FooterLink>
              <FooterLink href="/links/">Links</FooterLink>
              <FooterLink href="/status/">Site Status</FooterLink>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Community</h3>
            <div className="flex flex-col gap-2">
              <ExternalFooterLink href="https://discord.gg/QF5ZjVT4Sa">Discord</ExternalFooterLink>
              <ExternalFooterLink href="https://x.com/ProvenanceApp">X / Twitter</ExternalFooterLink>
              <ExternalFooterLink href="https://github.com/Provenance-Emu/Provenance">GitHub</ExternalFooterLink>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">More from Provenance</h3>
            <div className="flex flex-col gap-2">
              {family.filter(f => f.key !== 'ifly').map(f => (
                <ExternalFooterLink key={f.key} href={f.url}>{f.name}</ExternalFooterLink>
              ))}
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Joseph Mattiello. Built on{' '}
            <a href="https://github.com/Provenance-Emu/flycast" target="_blank" rel="noopener noreferrer" className="link-inline hover:text-gray-400 transition-colors">Flycast</a>.{' '}
            <a href="https://joemattiello.dev" target="_blank" rel="noopener noreferrer" className="link-inline hover:text-gray-400 transition-colors">Developer</a>.
          </p>
          <div className="flex gap-4">
            <FooterLink href="/support/">Support</FooterLink>
            <FooterLink href="/privacy/">Privacy</FooterLink>
            <FooterLink href="/licenses/">Licenses</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
