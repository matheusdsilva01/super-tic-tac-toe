import Link from "next/link";
import { Github, Users } from "lucide-react";

export function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="brand-link" aria-label="Super Jogo da Velha — início">
        <span className="brand-mark" aria-hidden="true">
          <span className="brand-pixels"><i /><i /><i /><i /></span>
        </span>
        <span className="brand-copy">
          <span className="brand-title">SUPER JOGO DA VELHA</span>
          <span className="brand-caption">ARCADE EDITION · 2P</span>
        </span>
      </Link>
      <nav className="header-actions" aria-label="Links principais">
        <Link href="/multiplayer" className="online-link">
          <Users size={15} aria-hidden="true" />
          <span>Jogar online</span>
        </Link>
        <Link
          href="https://github.com/matheusdsilva01"
          rel="noopener noreferrer"
          target="_blank"
          className="github-link"
          aria-label="GitHub do autor"
        >
          <Github size={17} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
