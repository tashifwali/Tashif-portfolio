"use client";

import dynamic from "next/dynamic";

const CanvasComponent = dynamic(() => import("./ThreeHeroContent"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#030014] text-[#00f5ff]">
      <div className="text-2xl font-mono animate-pulse tracking-widest uppercase">
        Initializing 3D Space...
      </div>
      <div className="mt-2 text-xs text-[#bd53ff] font-mono">
        Connecting to Neural Grid
      </div>
    </div>
  ),
});

export default function ThreeHeroScene() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
      <CanvasComponent />
    </div>
  );
}
