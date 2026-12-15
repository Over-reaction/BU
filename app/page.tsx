import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <main className="relative isolate flex flex-1 flex-col items-center justify-center gap-14 overflow-hidden px-6 py-20">
      <h1 className="bu-wordmark relative w-[clamp(10rem,22vw,15rem)]">
        <span className="sr-only">BU</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 220 112"
          className="w-full overflow-visible"
        >
          <g fill="none" stroke="currentColor" strokeWidth=".75">
            <path
              className="opacity-15"
              d="M-56 1H276M-56 111H276M0-39V151M220-39V151"
            />
            <path
              className="opacity-40"
              d="M-5 1H5M0-4V6M215 1H225M220-4V6M-5 111H5M0 106V116M215 111H225M220 106V116"
            />
          </g>
          <g fill="currentColor" fillRule="evenodd">
            <path d="M0 1H58C82 1 96 12 96 30C96 42 90 50 79 54C93 57 101 66 101 80C101 100 85 111 61 111H0ZM31 24V44H54C62 44 66 40 66 34S62 24 54 24ZM31 66V88H57C65 88 70 84 70 77S65 66 57 66Z" />
            <path d="M111 1H143V60C143 77 151 85 165.5 85S188 77 188 60V1H220V62C220 95 200 112 165.5 112S111 95 111 62Z" />
          </g>
        </svg>
      </h1>
      <Link
        href="/docs"
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-12 gap-4 rounded-full px-6 text-[15px] font-semibold shadow-sm",
        )}
      >
        开始使用
        <ArrowRight
          aria-hidden="true"
          className="size-4.5 motion-safe:transition-transform group-hover/button:translate-x-0.5"
        />
      </Link>
    </main>
  );
}
