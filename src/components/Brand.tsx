import Image from "next/image";
import Link from "next/link";

export function Emblem({ size = 40, className = "" }: { size?: number; className?: string }) {
  return <Image src="/brand/inter-emblem.png" alt="" width={size} height={size} className={className} priority />;
}

export function Wordmark({ dark = false, className = "h-7 w-auto" }: { dark?: boolean; className?: string }) {
  return (
    <Image
      src={dark ? "/brand/inter-wordmark-white.png" : "/brand/inter-wordmark.png"}
      alt="INTER · Instituto Interamericano de Lenguas"
      width={900}
      height={240}
      className={className}
      priority
    />
  );
}

export function BrandLockup({ dark = false, href = "/", compact = false }: { dark?: boolean; href?: string; compact?: boolean }) {
  return (
    <Link href={href} className={`flex items-center ${compact ? "gap-2 sm:gap-3" : "gap-3"}`} aria-label="INTER — inicio">
      <Emblem size={42} className={`drop-shadow-sm ${compact ? "h-8 w-8 sm:h-[42px] sm:w-[42px]" : ""}`} />
      <Wordmark dark={dark} className={compact ? "h-6 w-auto sm:h-8" : "h-8 w-auto"} />
    </Link>
  );
}
