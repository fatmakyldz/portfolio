import Image from "next/image";

// Device frames that present authentic screenshots without altering them.
export function Phone({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`rounded-[30px] bg-[#0b0b0b] p-[7px] shadow-[0_30px_60px_-20px_rgba(0,0,0,.55)] ring-1 ring-white/10 ${className}`}>
      <div className="overflow-hidden rounded-[24px] bg-white">
        <Image src={src} alt={alt} width={480} height={1040} sizes="260px" priority={priority} className="block h-auto w-full" />
      </div>
    </div>
  );
}

export function Browser({ src, alt, host, className = "", priority = false }: { src: string; alt: string; host?: string; className?: string; priority?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-xl bg-[#1d1b1b] shadow-[0_30px_70px_-25px_rgba(0,0,0,.6)] ring-1 ring-white/10 ${className}`}>
      <div className="flex items-center gap-1.5 px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        {host && <span className="ml-3 truncate rounded-md bg-white/10 px-3 py-0.5 text-[11px] text-white/60">{host}</span>}
      </div>
      <Image src={src} alt={alt} width={1200} height={639} sizes="(min-width: 1024px) 560px, 92vw" priority={priority} className="block h-auto w-full" />
    </div>
  );
}
