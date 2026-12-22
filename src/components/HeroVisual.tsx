import { Cycle } from "./Cycle";

const sites = [
  { src: "/img/site-fomer-en.webp", host: "fomertech.com" },
  { src: "/img/site-sezkar.webp", host: "sezkar.com" },
  { src: "/img/site-szg.webp", host: "szghafriyat.com" },
  { src: "/img/site-yildizbirlik.webp", host: "yildizbirlik.com.tr" },
];

// Hero collage: real screens from shipped work, cycling slowly.
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[1/0.92] w-full max-w-[640px]" role="img" aria-label="Screens from Fatma's shipped websites and apps">
      <div className="rise rise-2 absolute left-0 top-[4%] w-[88%] overflow-hidden rounded-xl bg-[#1d1b1b] shadow-[0_30px_70px_-25px_rgba(0,0,0,.6)] ring-1 ring-white/10">
        <div className="flex items-center gap-1.5 px-3.5 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-3 rounded-md bg-white/10 px-3 py-0.5 text-[11px] text-white/60">live client sites</span>
        </div>
        <Cycle images={sites.map((s) => s.src)} width={1200} height={639} interval={3600} sizes="(min-width:1024px) 560px, 90vw" />
      </div>
      <div className="rise rise-3 absolute bottom-0 right-[22%] w-[29%] -rotate-[3deg] rounded-[30px] bg-[#0b0b0b] p-[7px] shadow-[0_30px_60px_-20px_rgba(0,0,0,.55)] ring-1 ring-white/10">
        <div className="overflow-hidden rounded-[24px] bg-white">
          <Cycle images={["/img/sw-01-today.webp", "/img/sw-02-wardrobe.webp", "/img/sw-03-request.webp", "/img/sw-05-analysis.webp"]} width={480} height={1040} interval={3000} offset={700} sizes="200px" />
        </div>
      </div>
      <div className="rise rise-4 absolute bottom-[6%] right-0 w-[27%] rotate-[4deg] rounded-[30px] bg-[#0b0b0b] p-[7px] shadow-[0_30px_60px_-20px_rgba(0,0,0,.55)] ring-1 ring-white/10">
        <div className="overflow-hidden rounded-[24px] bg-white">
          <Cycle images={["/img/ss-pazar.webp", "/img/ss-yigin.webp", "/img/ss-kale.webp", "/img/ss-liman.webp"]} width={480} height={853} interval={3000} offset={1500} sizes="190px" />
        </div>
      </div>
    </div>
  );
}
