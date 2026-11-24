"use client";

import { useCallback, useEffect } from "react";
import { PlayX } from "@/components/home/PlayX";
import { Play0 } from "@/components/home/Play0";

interface ModalWinnerProps {
  winner: string;
  closeModal: () => void;
}

export function ModalWinner({ closeModal, winner }: ModalWinnerProps) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    },
    [closeModal],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <section
        className="modal-card winner-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="winner-title"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="panel-kicker">FIM DE JOGO</p>
        <div className="winner-mark" aria-hidden="true">
          {winner === "X" ? <PlayX /> : <Play0 />}
        </div>
        <h2 className="winner-title" id="winner-title">Vitória do jogador {winner === "0" ? "O" : winner}</h2>
        <p className="winner-copy">Boa partida. O tabuleiro está pronto para outra.</p>
        <button className="control-button primary" onClick={closeModal} type="button">
          Jogar novamente
        </button>
      </section>
    </div>
  );
}
