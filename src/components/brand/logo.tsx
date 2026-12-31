import Image from "next/image";

/** Official artwork: mark | wordmark. CSS picks the theme variant. */
export function Logo() {
  return (
    <span className="flex items-center gap-3 sm:gap-4">
      <Image src="/brand/mark-dark.svg" alt="" width={200} height={76} loading="eager" className="hidden h-9 w-auto sm:h-11 dark:block" />
      <Image src="/brand/mark-light.svg" alt="" width={200} height={76} loading="eager" className="h-9 w-auto sm:h-11 dark:hidden" />
      <span className="bg-line h-9 w-px" />
      <Image src="/brand/wordmark-dark.svg" alt="BASH MATRIX" width={440} height={26} loading="eager" className="hidden h-auto w-24 min-[400px]:w-32 sm:w-44 dark:block" />
      <Image src="/brand/wordmark-light.svg" alt="BASH MATRIX" width={440} height={26} loading="eager" className="h-auto w-24 min-[400px]:w-32 sm:w-44 dark:hidden" />
    </span>
  );
}
