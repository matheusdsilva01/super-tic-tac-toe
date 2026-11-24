import Link from "next/link";
import { Github, Users } from "lucide-react";

export function Header() {
  return (
    <header className="mx-auto flex min-h-19.5 w-[calc(100%-48px)] max-w-280 items-center justify-between border-b border-[#97aee729] max-md:min-h-17.5 max-md:w-[calc(100%-32px)] max-sm:min-h-16 max-sm:w-[calc(100%-24px)]">
      <Link href="/" className="inline-flex items-center gap-3 text-[#f3f5ff] no-underline" aria-label="Super Jogo da Velha — início">
        <span className="grid h-9.5 w-9.5 place-items-center rounded-sm border border-[#49577b] bg-[#19233b] text-[#f8d66d] shadow-[3px_3px_0_#070a13] max-sm:h-8.25 max-sm:w-8.25" aria-hidden="true">
          <span className="grid h-4.5 w-4.5 grid-cols-2 gap-0.75">
            <i className="block bg-current" /><i className="block bg-current opacity-45" /><i className="block bg-current opacity-45" /><i className="block bg-current" />
          </span>
        </span>
        <span className="grid gap-0.5">
          <span className="font-mono text-[12px] font-extrabold tracking-[.035em] max-sm:text-[10px]">SUPER JOGO DA VELHA</span>
          <span className="font-mono text-[8px] font-semibold tracking-widest text-[#9aa8c3] uppercase max-sm:text-[7px]">ARCADE EDITION · 2P</span>
        </span>
      </Link>
      <nav className="flex items-center gap-2.5 max-sm:gap-1.75" aria-label="Links principais">
        <Link href="/multiplayer" className="flex min-h-9.5 items-center gap-2 rounded-sm border border-[#52618a] bg-[#1b2642] px-3.25 text-[10px] font-bold text-[#67e8f9] uppercase no-underline shadow-[3px_3px_0_#070a13] transition-[transform,border-color,background] duration-150 hover:-translate-px hover:border-[#67e8f9] hover:bg-[#202f50] max-sm:min-h-8.5 max-sm:gap-1.5 max-sm:px-2.25 max-sm:text-[8px]">
          <Users size={15} aria-hidden="true" />
          <span>Jogar online</span>
        </Link>
        <Link
          href="https://github.com/matheusdsilva01"
          rel="noopener noreferrer"
          target="_blank"
          className="flex h-9.5 w-9.5 items-center justify-center rounded-sm border border-[#394563] bg-[#141c2e] text-[#c0c9df] shadow-[3px_3px_0_#070a13] transition-[transform,border-color,color] duration-150 hover:-translate-px hover:border-[#8290b2] hover:text-white max-sm:h-8.25 max-sm:w-8.25"
          aria-label="GitHub do autor"
        >
          <Github size={17} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
