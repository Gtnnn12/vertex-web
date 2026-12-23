import type { ReactNode } from 'react';
import { Nav } from '@/components/layout/Nav';

export function AuthShell({ children }: { children: ReactNode }) {
  return <div className="vertex-auth-page relative flex min-h-svh flex-col overflow-hidden bg-[#faf8f3] text-[#17151d]">
    <div aria-hidden="true" className="vertex-auth-rule absolute -right-52 top-36 h-[34rem] w-[34rem] rounded-full border border-[#b19be5]/25" />
    <Nav />
    <div className="relative z-[1] flex flex-1 items-center justify-center px-5 pb-12 pt-16 sm:px-8 sm:pt-20">{children}</div>
  </div>;
}
