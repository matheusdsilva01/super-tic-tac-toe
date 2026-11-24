"use client";

import { HelpCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

export const HowToPlay = () => {
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenModal(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <button
        className="control-button primary"
        onClick={() => setOpenModal(true)}
        type="button"
      >
        <HelpCircle size={14} aria-hidden="true" />
        Como jogar
      </button>
      {openModal && (
        <div
          className="modal-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpenModal(false);
          }}
        >
          <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="how-to-play-title">
            <button
              className="modal-close"
              onClick={() => setOpenModal(false)}
              aria-label="Fechar instruções"
              type="button"
            >
              <X size={17} />
            </button>
            <p className="panel-kicker">MANUAL DO JOGADOR</p>
            <h2 className="modal-title" id="how-to-play-title">Como jogar — Super Jogo da Velha</h2>
            <h3 className="modal-section-title">Objetivo</h3>
            <p className="modal-copy">
              Alterne as jogadas e forme uma linha com três peças na horizontal,
              vertical ou diagonal para vencer.
            </p>
            <h3 className="modal-section-title">Regra especial</h3>
            <p className="modal-copy">
              Cada jogador pode ter até três peças no tabuleiro. Ao fazer a
              quarta jogada, sua peça mais antiga será sinalizada e removida
              depois do próximo movimento.
            </p>
            <video className="modal-video" autoPlay muted loop playsInline>
              <source src="/media/preview.webm" type="video/webm" />
              <source src="/media/preview.mp4" type="video/mp4" />
            </video>
          </section>
        </div>
      )}
    </>
  );
};
