export type UpdateTag = 'feature' | 'fix' | 'app' | 'web';

export interface UpdateEntry {
  version: string;
  date: string; // ISO date (YYYY-MM-DD)
  tag: UpdateTag;
  title: string;
  description: string;
  items: string[];
}

export const updates: UpdateEntry[] = [
  {
    version: 'web 1.4.0',
    date: '2026-09-11',
    tag: 'web',
    title: 'App Showcase scrollytelling',
    description:
      'The landing now tells the product story with an interactive scroll-driven sequence instead of a static section.',
    items: [
      '3D skeleton mockup with a compressed scroll timeline (300vh pinned stage)',
      'Four overlapping narrative phases: voice, video, screen share, open source',
      'Chapter rail with live progress, typing pill and animated voice equalizer inside the mockup',
      'Static fallback for mobile and reduced-motion users',
    ],
  },
  {
    version: 'web 1.3.0',
    date: '2026-09-08',
    tag: 'feature',
    title: 'Beta section redesign — Split Spec',
    description:
      'A cleaner, more direct beta section: the pitch on the left, a live status sheet on the right.',
    items: [
      'Two-column Split Spec layout with per-line title reveal',
      'Spec sheet rows: version, platform, status, beta window',
      'Staggered row entrances and premium easing across the section',
      'Fixed line-reveal animations that could stay hidden under overflow clipping',
    ],
  },
  {
    version: 'v0.1.0',
    date: '2026-09-02',
    tag: 'app',
    title: 'Voice stabilization pass',
    description:
      'Quality-of-life fixes across the desktop client ahead of the beta window.',
    items: [
      'RNNoise noise suppression tuned for quieter input levels',
      'Voice channel reconnects handle network changes without a full restart',
      'Lower idle CPU usage while connected to a voice channel',
    ],
  },
  {
    version: 'web 1.2.1',
    date: '2026-08-27',
    tag: 'fix',
    title: 'Navigation and smooth-scroll fixes',
    description:
      'Anchor navigation and section indicators now behave consistently with Lenis smooth scrolling.',
    items: [
      'Anchor links (#beta, #faq) scroll precisely under the fixed nav',
      'Removed the scroll-behavior conflict between native CSS and Lenis',
      'Animated active-section indicator in the nav tracks sections reliably',
      'FAQ accordion rebuilt with an accessible grid-rows animation',
    ],
  },
];
