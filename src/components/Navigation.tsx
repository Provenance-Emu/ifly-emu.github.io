import GlassNav from '@/components/redesign/GlassNav';
import { DiscordIcon } from '@/components/SocialButton';
import { GitHubIcon } from '@/components/ButtonLink';

// Five primary items plus a More menu (redesign plan, Dec 2026). Every route
// from the old 11-item bar is still reachable, either here or under More.
export default function Navigation() {
  return (
    <GlassNav
      name="iFly"
      accent="#ff8a38"
      primary={[
        { href: '/downloads/', label: 'Download' },
        { href: '/features/', label: 'Features' },
        { href: '/guide/', label: 'Guide' },
        { href: '/blog/', label: 'Blog' },
        { href: '/support/', label: 'Support' },
      ]}
      more={[
        { href: '/plus/', label: 'Plus' },
        { href: '/sources/', label: 'Sources' },
        { href: '/status/', label: 'Status' },
        { href: '/about/', label: 'About' },
        { href: '/donate/', label: 'Donate' },
      ]}
      social={[
        { href: 'https://discord.gg/QF5ZjVT4Sa', label: 'iFly on Discord', icon: <DiscordIcon className="h-5 w-5" /> },
        { href: 'https://github.com/Provenance-Emu', label: 'Provenance-Emu on GitHub', icon: <GitHubIcon className="h-5 w-5" /> },
      ]}
    />
  );
}
