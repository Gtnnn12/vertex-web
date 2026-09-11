import { Nav } from '@/components/layout/Nav';
import { Hero } from '@/components/sections/Hero';
import { WhatIsVertex } from '@/components/sections/WhatIsVertex';
import { AppShowcase } from '@/components/sections/AppShowcase';
import { Beta } from '@/components/sections/Beta';
import { WhyVertex } from '@/components/sections/WhyVertex';
import { Communication } from '@/components/sections/Communication';
import { ScreenSharing } from '@/components/sections/ScreenSharing';
import { Customize } from '@/components/sections/Customize';
import { Desktop } from '@/components/sections/Desktop';
import { OpenSource } from '@/components/sections/OpenSource';
import { WhoIsBuilding } from '@/components/sections/WhoIsBuilding';
import { FAQ } from '@/components/sections/FAQ';
import { Community } from '@/components/sections/Community';
import { Footer } from '@/components/sections/Footer';

export function HomePage() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <WhatIsVertex />
      <AppShowcase />
      <Beta />
      <WhyVertex />
      <Communication />
      <ScreenSharing />
      <Customize />
      <Desktop />
      <OpenSource />
      <WhoIsBuilding />
      <FAQ />
      <Community />
      <Footer />
    </main>
  );
}
