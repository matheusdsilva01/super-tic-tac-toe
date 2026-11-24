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
    (event: KeyboardEvent) => { if (event.key === "Escape") closeModal(); },
    [closeModal],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="fixed z-50 inset-0 flex items-center justify-center overflow-y-auto bg-[rgba(3,5,12,.82)] p-5 backdrop-blur-[7px]" onClick={closeModal}>
      <section
        className="relative w-[min(100%,430px)] rounded-sm border border-[#455577] bg-[#141d31] p-7.5 text-center shadow-[6px_6px_0_#05070e,0_25px_80px_rgba(0,0,0,.55)]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="winner-title"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="m-0 font-mono text-[9px] font-semibold tracking-[0.13em] text-[#8998b8]">FIM DE JOGO</p>
        <div className="my-3.75 flex justify-center [&>svg]:h-15.5 [&>svg]:w-15.5 [&>svg]:drop-shadow-[3px_3px_0_rgba(0,0,0,.35)]" aria-hidden="true">
          {winner === "X" ? <PlayX /> : <Play0 />}
        </div>
        <h2 className="mt-2.5 mb-1 text-[25px] font-[750] tracking-[-.06em] text-white" id="winner-title">Vitória do jogador {winner === "0" ? "O" : winner}</h2>
        <p className="mb-5.25 text-[11px] text-[#9ba8c1]">Boa partida. O tabuleiro está pronto para outra.</p>
        <button className="mx-auto flex min-h-8.75 items-center justify-center gap-1.75 rounded-[3px] border border-[#507a8d] bg-[#173448] px-2.5 font-mono text-[9px] font-bold text-[#67e8f9] uppercase shadow-[2px_2px_0_#080b14] transition-[transform,border-color,background] duration-150 hover:-translate-px hover:border-[#67e8f9] hover:bg-[#1c4051]" onClick={closeModal} type="button">Jogar novamente</button>
      </section>
    </div>
  );
}
