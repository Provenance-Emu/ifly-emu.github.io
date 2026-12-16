import Link from 'next/link';
import BlogArticle, { blogPostMetadata } from '@/components/blog/BlogArticle';

const SLUG = 'december-2026-update';
export const metadata = blogPostMetadata(SLUG);

export default function Post() {
  return (
    <BlogArticle slug={SLUG}>
      <p>
        Most of what landed in iFly in the first two weeks of December is plumbing: a new nearby-sharing protocol shared
        with Provenance and iCube, a render-target diet for Room Light, and fixes for crashes that Sentry caught on
        TestFlight. All of it is in the current <Link href="/testflight/">TestFlight build</Link>.
      </p>

      <h2>Nearby sharing moved to ContinuityKit 2.0</h2>
      <p>
        iFly 1.x advertised its library as <code>_ifly-continuity._tcp</code> and served it from the same web server
        that takes ROM uploads, so turning on Share My Library kept that server running through gameplay. Provenance and
        iCube each had their own protocol, and none of the three could read the others.
      </p>
      <p>
        All three apps now speak <a href="https://github.com/Provenance-Emu/ContinuityKit">ContinuityKit 2.0.0</a>{' '}
        (iFly #1066). iFly runs its own TLS listener, pinned to the device key and advertised as{' '}
        <code>_pvcontinuity._tcp</code>, only while Share My Library is on or a game is offered, and the upload server
        stops for gameplay again. Access is a PIN shown on the host, the CloudKit proof that both devices are on your
        iCloud account, or an Allow / Always / Don’t Share prompt. “Ask Per Game” is now “Just This Time”, because 2.0
        has no per-copy prompt.
      </p>
      <p>What this costs you, for now:</p>
      <ul>
        <li>Old pairings aren’t migrated. Pair your devices again once.</li>
        <li>
          Saves, VMU cards, BIOS files and extras don’t move between devices. Copies carry game files only, and the
          saves screen says so. They come back with the shared save rules, which are scheduled after Provenance 3.4.0.
        </li>
        <li>Continuing a game that’s running in Provenance isn’t offered yet.</li>
      </ul>

      <h2>Room Light: about 32 bytes per pixel down to 6</h2>
      <p>
        A TestFlight report asked whether the TV bezel’s room and screen effects work with a post-processing shader,
        and said both together were slow. They do compose: the shader runs into a tube-sized texture and the TV preset
        builds the scene from that, so reflections and the room glow come from the filtered picture. The slow part was
        Room Light.
      </p>
      <p>
        Its preset, <code>uborder-koko-ambi</code>, is 5 passes, and 4 of them were tube-sized (about 1445x1084 on an
        iPhone Pro Max). Two of those passes expect to read a mipmap level about 8 texels tall, but{' '}
        <code>PVSlangRuntime</code> allocates no mipmaps, so each of the 28 samples per pixel read a single texel of the
        full-size picture. Full-size float passes, for a glow with no detail in it.
      </p>
      <p>
        Passes 0 to 2 now run at 1/2, 1/4 and 1/8 size, each a 2x2 box filter, so the light reads 8x8 averages like the
        preset intended (#1062). Render targets went from about 32 bytes per tube pixel to about 6.
      </p>

      <h2>On-screen keyboard latency</h2>
      <p>
        A player reported keystroke delay in The Typing of the Dead on the on-screen keyboard. The bridge call and the
        core’s key write are both synchronous, so the delay was on the UI side, and #1080 changes four things there. The
        biggest suspect: the keyboard sits on the bottom edge, and iOS holds touches near the home indicator until it
        rules out a home swipe. iFly now defers that system gesture during gameplay. Each tap also re-rendered the whole
        keyboard twice, and every key built its own haptic generator.
      </p>
      <p>
        I don’t know yet which of the four was the reporter’s delay. Touch-to-key delays of 30 ms or more now log at
        notice level under <code>VirtualKeyboard</code>, so Console on a device shows them without a debugger.
      </p>

      <h2>Crashes and hangs</h2>
      <ul>
        <li>
          <code>InitAudio</code> and <code>TermAudio</code> could overlap in the Flycast core. They’re serialized now
          (IFLY-11, #1063).
        </li>
        <li>A VMU card crash in <code>libevmu</code> (IFLY-Z) and two main-thread hangs (IFLY-T, IFLY-W), #1058.</li>
        <li>Deleting a game resolved its id with <code>model(for:)</code>, which could crash; it fetches now (IFLY-13, #1070).</li>
      </ul>

      <h2>Smaller things</h2>
      <ul>
        <li>Arcade Coin, Service and Test buttons on skins that have a service panel (#1049).</li>
        <li>Swipe down to close the pause menu from any page (#1060).</li>
        <li>A fix for the default skin’s Start button hit area, and for control haptics that fired late (#1061).</li>
      </ul>
      <p>
        Not verified on a device yet: the keyboard change and the Room Light timing. If either still feels slow on your
        hardware, the <a href="https://discord.gg/QF5ZjVT4Sa">Discord</a> is where I read reports first.
      </p>
    </BlogArticle>
  );
}
