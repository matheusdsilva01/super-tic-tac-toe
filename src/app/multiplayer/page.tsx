"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, Plus, Users } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { useCreateRoom } from "@/hooks/useCreateRoom";

export default function MultiplayerPage() {
  const router = useRouter();
  const { createRoom, isCreating, error } = useCreateRoom();

  const handleCreateRoom = async () => {
    const roomId = await createRoom();
    if (roomId) router.push(`/room/${encodeURIComponent(roomId)}`);
  };

  return (
    <main className="site-shell">
      <Header />
      <div className="page-main multiplayer-main">
        <section className="online-card">
          <div className="online-card-top">
            <span className="online-icon"><Users size={24} aria-hidden="true" /></span>
            <span className="match-tag"><span className="online-indicator" /> VERSUS ONLINE</span>
          </div>
          <p className="eyebrow">PARTIDA EM TEMPO REAL</p>
          <h1 className="page-title online-title">
            Chame alguém<br />
            <span>pro tabuleiro.</span>
          </h1>
          <p className="page-description online-description">
            Crie uma sala privada, compartilhe o link e descubra quem domina a
            regra das três peças.
          </p>
          <div className="versus-row" aria-label="Dois jogadores">
            <span className="versus-player"><b className="versus-x">X</b><span>VOCÊ</span></span>
            <span className="versus-divider">VS</span>
            <span className="versus-player"><b className="versus-o">O</b><span>AMIGO</span></span>
          </div>
          <button
            className="create-room-button"
            onClick={handleCreateRoom}
            type="button"
            disabled={isCreating}
            aria-busy={isCreating}
          >
            <Plus size={17} aria-hidden="true" />
            {isCreating ? "Criando sala..." : "Criar sala"}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          {error && <p className="create-room-error" role="alert">{error}</p>}
          <p className="online-footnote">SEM CADASTRO · LINK PRIVADO · 2 JOGADORES</p>
        </section>
        <div className="online-side-note">
          <span className="side-note-number">01 / 02</span>
          <span>Uma sala será criada só para esta partida.</span>
        </div>
      </div>
    </main>
  );
}
