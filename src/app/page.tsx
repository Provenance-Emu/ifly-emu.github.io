import SharedMediaHero from '@provenance-emu/web-media/hero';
import MediaGallery from '@provenance-emu/web-media/gallery';
import { preload } from 'react-dom';
import type { Metadata } from 'next';
import GradientButton from '@/components/ui/GradientButton';
import DownloadSection from '@/components/DownloadSection';
import SocialButton, { DiscordIcon, XIcon, BmcIcon, PatreonIcon } from '@/components/SocialButton';
import PreviewMedia from '@/components/PreviewMedia';
import VideoShowcase from '@/components/VideoShowcase';
import Bento from '@/components/redesign/Bento';
import ScrollStory from '@/components/redesign/ScrollStory';
import Marquee from '@/components/redesign/Marquee';
import OpenSource, { type FeedSnapshot } from '@/components/redesign/OpenSource';
import SectionHead from '@/components/redesign/SectionHead';
import { galleryGroups } from '@/data/gallery';
import { screenshots } from '@/data/screenshots';
import feed from '@/data/github-feed.json';

export const metadata: Metadata = {
  title: 'iFly – Dreamcast Emulator for iOS & tvOS',
  description: 'Play classic Sega Dreamcast games on your iPhone, iPad, and Apple TV. Free, open-source emulation with Metal shaders, MFi controller support, save states, and automatic cheat downloads.',
  alternates: { canonical: 'https://ifly-emu.com/' },
};

const shot = (device: 'iphone' | 'ipad' | 'watch', slug: string) => {
  const item = screenshots(device, { featured: true }).find(s => s.slug === slug);
  if (!item) throw new Error(`Missing featured screenshot ${device}/${slug}`);
  return item;
};

// Homebrew captures only, same rule as the gallery: no commercial game art.
const storyImage = (device: 'iphone' | 'ipad' | 'watch', slug: string) => {
  const item = shot(device, slug);
  return { src: item.webp, alt: item.alt, width: item.width, height: item.height };
};

const marqueeItems = screenshots('iphone', { featured: true })
  .concat(screenshots('ipad', { featured: true }), screenshots('watch', { featured: true }))
  .map(item => ({
    src: item.device === 'watch' ? item.webp : item.webp.replace(/\.webp$/, '-thumb.webp'),
    alt: item.alt,
    caption: item.caption ?? item.alt,
    width: Math.min(item.width, 640),
    height: Math.round(item.height * Math.min(item.width, 640) / item.width),
  }));

const heroPoster = '/video/hero/gravity-wave.webp';

export default function Home() {
  preload(heroPoster, { as: 'image', fetchPriority: 'high' });
  return (
    <div className="min-h-screen bg-[#0c0a09]">

      <PreviewMedia>
        <SharedMediaHero
          brand="fly"
          title="Dreamcast, in your hands."
          description="Play Dreamcast, NAOMI, NAOMI 2, and Atomiswave on iPhone, iPad, and Apple TV."
          primary={{ src: '/video/hero/gravity-wave.mp4', poster: heroPoster, label: 'Gravity Wave · Dreamcast', width: 576, height: 432 }}
          companion={{ src: '/video/hero/live-vmu.mp4', poster: '/video/hero/live-vmu.webp', label: 'Live VMU · Apple Watch', width: 416, height: 496 }}
          detail="Apple Watch VMU is a Plus feature in the App Store edition."
          actions={<>
            <GradientButton href="/testflight/">TestFlight Beta</GradientButton>
            <GradientButton href="/downloads/" variant="outline">Download IPA</GradientButton>
          </>}
        />

        <section aria-label="Why iFly" className="mx-auto max-w-[80rem] px-[clamp(1.25rem,4vw,3rem)] pt-10 md:pt-14">
          <Bento
            brand="fly"
            label="iFly at a glance"
            tiles={[
              { value: 'JIT-free', label: 'Full speed', body: 'Custom Apple-silicon CPU work runs Dreamcast at full speed with no JIT, upscaled to 1440p or 4K on recent devices.', size: 'wide-tall' },
              { value: '1K+', label: 'Metal shaders', body: 'A native shader library on a Metal renderer built for Apple GPUs.', size: 'wide' },
              { value: '3', label: 'Platforms', body: 'iPhone, iPad and Apple TV.' },
              { value: 'Free', label: 'Open source', body: 'Built on Provenance and Flycast.' },
              { label: 'Live VMU', body: 'A floating VMU while you play, and on Apple Watch.' },
              { label: 'iCloud sync', body: 'Saves, VMUs and BIOS follow you across devices. Games stay local.' },
              { label: 'Controllers', body: 'DualShock, DualSense, Xbox, Switch and MFi, with Jump Pack rumble.', size: 'wide' },
            ]}
          />
        </section>

        <VideoShowcase />
      </PreviewMedia>

      <section aria-labelledby="story-title" className="mx-auto max-w-[80rem] px-[clamp(1.25rem,4vw,3rem)] py-16 md:py-24">
        <SectionHead brand="fly" id="story-title" eyebrow="Features" title="Built for the way you play." />
        <ScrollStory
          brand="fly"
          steps={[
            { id: 'library', title: 'Pick up where you left off.', body: 'Browse Dreamcast and arcade games, jump back into a recent run, and see your save states in one place.', href: '/features/', linkLabel: 'Explore features', image: storyImage('ipad', 'saves') },
            { id: 'controls', title: 'Touch controls with a live VMU.', body: 'Dreamcast touch controls sized for your phone, with the VMU screen live beside the game.', image: storyImage('iphone', 'play') },
            { id: 'themes', title: 'Make it yours.', body: 'Switch library themes, from Naomi dark to Matrix, and keep clear game covers in every one.', image: storyImage('iphone', 'themes') },
            { id: 'watch', title: 'Your VMU, on your wrist.', body: 'Watch the VMU live on Apple Watch, with LCD filters and VMU backup cards. A Plus feature in the App Store edition; sideloaded builds include it.', href: '/plus/', linkLabel: 'About Plus', image: storyImage('watch', 'live') },
            { id: 'ipad', title: 'Big-screen landscape play.', body: 'Landscape controls and the VMU on iPad, at full speed.', image: storyImage('ipad', 'play') },
          ]}
        />
      </section>

      <section aria-label="Captured in iFly" className="py-8 md:py-12">
        <Marquee brand="fly" label="Screens captured in iFly" items={marqueeItems} />
      </section>

      <section id="screenshots" aria-labelledby="screenshots-title" className="mx-auto max-w-[80rem] scroll-mt-24 px-[clamp(1.25rem,4vw,3rem)] py-16 md:py-24">
        <SectionHead brand="fly" id="screenshots-title" eyebrow="Screenshots" title="See it in action" lede="Actual app captures with homebrew games. Game files are imported separately." />
        <MediaGallery brand="fly" groups={galleryGroups} />
        <p className="mt-8 text-center text-xs text-gray-400">Serpent XL is a derivative of <a href="https://github.com/jahan-addison/serpent" className="underline">Serpent</a>. <a href="/media/credits/serpent-xl-license.txt" className="underline">BSD license</a>.</p>
      </section>

      <div id="download" className="scroll-mt-24">
        <DownloadSection className="py-16 md:py-24" />
      </div>

      <section aria-labelledby="oss-title" className="mx-auto max-w-[80rem] px-[clamp(1.25rem,4vw,3rem)] py-16 md:py-24">
        <SectionHead brand="fly" id="oss-title" eyebrow="Open source" title="Free, and built in the open." lede="iFly is built on Provenance and Flycast. Here’s what’s been happening." />
        <OpenSource brand="fly" feed={feed as FeedSnapshot} />
      </section>

      <section aria-label="Community and support" className="border-t border-white/10">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="reveal border-t border-white/15 pt-5">
            <h2 className="mb-1.5 text-xl font-semibold text-white">Community</h2>
            <p className="mb-6 text-sm leading-relaxed text-gray-400">Ask for help or follow development.</p>
            <div className="flex flex-wrap items-center gap-3">
              <SocialButton href="https://discord.gg/QF5ZjVT4Sa" label="Join our Discord" leftIcon={<DiscordIcon className="w-5 h-5" />} variant="discord" />
              <SocialButton href="https://x.com/ProvenanceApp" label="Follow on X/Twitter" leftIcon={<XIcon className="w-5 h-5" />} variant="x" />
            </div>
          </div>
          <div className="reveal border-t border-white/15 pt-5">
            <h2 className="mb-1.5 text-xl font-semibold text-white">Support development</h2>
            <p className="mb-6 text-sm leading-relaxed text-gray-400">Help keep iFly free and actively developed.</p>
            <div className="flex flex-wrap items-center gap-3">
              <SocialButton href="https://buymeacoffee.com/joemattiello" label="Buy Me a Coffee" leftIcon={<BmcIcon className="w-5 h-5" />} variant="bmc" />
              <SocialButton href="https://www.patreon.com/provenance" label="Support on Patreon" leftIcon={<PatreonIcon className="w-5 h-5" />} variant="patreon" />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
