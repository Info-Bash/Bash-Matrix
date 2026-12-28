import Image from "next/image";

/** Official artwork. CSS picks the variant, so there is no hydration mismatch. */
export function Logo({ className = "" }: { className?: string }) {
  const size = "h-auto w-44";
  return (
    <span className={`inline-block ${className}`}>
      <Image src="/brand/wordmark-dark.svg" alt="BASH MATRIX" width={440} height={26} loading="eager" className={`${size} hidden dark:block`} />
      <Image src="/brand/wordmark-light.svg" alt="BASH MATRIX" width={440} height={26} loading="eager" className={`${size} dark:hidden`} />
    </span>
  );
}
