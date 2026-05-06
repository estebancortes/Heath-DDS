"use client";

type GsapBundle = {
  gsap: (typeof import("gsap"))["default"];
  ScrollTrigger: (typeof import("gsap/ScrollTrigger"))["ScrollTrigger"];
  SplitText: (typeof import("gsap/SplitText"))["SplitText"];
};

let bundlePromise: Promise<GsapBundle> | null = null;

export async function getGsap(): Promise<GsapBundle> {
  if (!bundlePromise) {
    bundlePromise = Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("gsap/SplitText"),
    ]).then(([gsapModule, scrollTriggerModule, splitTextModule]) => {
        const gsap = gsapModule.default;
        const { ScrollTrigger } = scrollTriggerModule;
        const { SplitText } = splitTextModule;
        gsap.registerPlugin(ScrollTrigger, SplitText);
        return { gsap, ScrollTrigger, SplitText };
      });
  }

  return bundlePromise;
}
