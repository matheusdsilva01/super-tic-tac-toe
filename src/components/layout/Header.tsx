import Link from "next/link";
import { Github, Users } from "lucide-react";

export function Header() {
  return (
    <header className="mx-auto flex min-h-[78px] w-[calc(100%-48px)] max-w-[1120px] items-center justify-between border-b border-[#97aee729] max-md:min-h-[70px] max-md:w-[calc(100%-32px)] max-sm:min-h-[64px] max-sm:w-[calc(100%-24px)]">
      <Link href="/" className="inline-flex items-center gap-3 text-[#f3f5ff] no-underline" aria-label="Super Jogo da Velha — início">
        <span className="grid h-[38px] w-[38px] place-items-center rounded-[4px] border border-[#49577b] bg-[#19233b] text-[#f8d66d] shadow-[3px_3px_0_#070a13] max-sm:h-[33px] max-sm:w-[33px]" aria-hidden="true">
          <span className="grid h-[18px] w-[18px] grid-cols-2 gap-[3px]">
            <i className="block bg-current" /><i className="block bg-current opacity-45" /><i className="block bg-current opacity-45" /><i className="block bg-current" />
          </span>
        </span>
        <span className="grid gap-[2px]">
          <span className="font-mono text-[12px] font-extrabold tracking-[.035em] max-sm:text-[10px]">SUPER JOGO DA VELHA</span>
          <span className="font-mono text-[8px] font-semibold tracking-[.1em] text-[#9aa8c3] uppercase max-sm:text-[7px]">ARCADE EDITION · 2P</span>
        </span>
      </Link>
      <nav className="flex items-center gap-[10px] max-sm:gap-[7px]" aria-label="Links principais">
        <Link href="/multiplayer" className="flex min-h-[38px] items-center gap-2 rounded-[4px] border border-[#52618a] bg-[#1b2642] px-[13px] text-[10px] font-bold text-[#67e8f9] uppercase no-underline shadow-[3px_3px_0_#070a13] transition-[transform,border-color,background] duration-150 hover:-translate-[1px] hover:border-[#67e8f9] hover:bg-[#202f50] max-sm:min-h-[34px] max-sm:gap-[6px] max-sm:px-[9px] max-sm:text-[8px]">
          <Users size={15} aria-hidden="true" />
          <span>Jogar online</span>
        </Link>
        <Link
          href="https://github.com/matheusdsilva01"
          rel="noopener noreferrer"
          target="_blank"
          className="flex h-[38px] w-[38px] items-center justify-center rounded-[4px] border border-[#394563] bg-[#141c2e] text-[#c0c9df] shadow-[3px_3px_0_#070a13] transition-[transform,border-color,color] duration-150 hover:-translate-[1px] hover:border-[#8290b2] hover:text-white max-sm:h-[33px] max-sm:w-[33px]"
          aria-label="GitHub do autor"
        >
          <Github size={17} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
