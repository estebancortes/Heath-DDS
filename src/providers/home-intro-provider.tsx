"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { HomeLoader } from "@/components/home/home-loader";

type HomeIntroContextValue = {
  introReady: boolean;
};

const HomeIntroContext = createContext<HomeIntroContextValue>({
  introReady: true,
});

export function HomeIntroProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [introSeen, setIntroSeen] = useState(false);

  const introReady = !isHome || introSeen;
  const value = useMemo(() => ({ introReady }), [introReady]);

  return (
    <HomeIntroContext.Provider value={value}>
      {children}
      {isHome && !introReady ? <HomeLoader onComplete={() => setIntroSeen(true)} /> : null}
    </HomeIntroContext.Provider>
  );
}

export function useHomeIntro() {
  return useContext(HomeIntroContext);
}
