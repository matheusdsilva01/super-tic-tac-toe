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
        className="flex min-h-[35px] flex-1 items-center justify-center gap-[7px] rounded-[3px] border border-[#507a8d] bg-[#173448] px-[10px] font-mono text-[9px] font-bold text-[#67e8f9] uppercase shadow-[2px_2px_0_#080b14] transition-[transform,border-color,background] duration-150 hover:-translate-[1px] hover:border-[#67e8f9] hover:bg-[#1c4051] max-sm:px-[7px] max-sm:text-[8px]"
        onClick={() => setOpenModal(true)}
        type="button"
      >
        <HelpCircle size={14} aria-hidden="true" />Como jogar
      </button>
      {openModal && (
        <div
          className="fixed z-50 inset-0 flex items-center justify-center overflow-y-auto bg-[rgba(3,5,12,.82)] p-5 backdrop-blur-[7px]"
          onClick={(event) => { if (event.target === event.currentTarget) setOpenModal(false); }}
        >
          <section className="relative w-[min(100%,520px)] rounded-[4px] border border-[#455577] bg-[#141d31] p-7 shadow-[6px_6px_0_#05070e,0_25px_80px_rgba(0,0,0,.55)] max-sm:p-[23px_18px]" role="dialog" aria-modal="true" aria-labelledby="how-to-play-title">
            <button className="absolute top-[14px] right-[14px] grid h-8 w-8 place-items-center rounded-[3px] border border-[#3b4967] bg-[#19243c] text-[#a7b3cd]" onClick={() => setOpenModal(false)} aria-label="Fechar instruções" type="button">
              <X size={17} />
            </button>
            <p className="m-0 font-mono text-[9px] font-semibold tracking-[0.13em] text-[#8998b8]">MANUAL DO JOGADOR</p>
            <h2 className="mt-2 mr-[38px] mb-[18px] ml-0 text-[22px] font-bold tracking-[-.05em] text-white" id="how-to-play-title">Como jogar — Super Jogo da Velha</h2>
            <h3 className="mt-[17px] mb-[5px] text-[12px] font-bold text-[#e4eafa]">Objetivo</h3>
            <p className="m-0 text-[11px] leading-[1.75] text-[#a2aec6]">Alterne as jogadas e forme uma linha com três peças na horizontal, vertical ou diagonal para vencer.</p>
            <h3 className="mt-[17px] mb-[5px] text-[12px] font-bold text-[#e4eafa]">Regra especial</h3>
            <p className="m-0 text-[11px] leading-[1.75] text-[#a2aec6]">Cada jogador pode ter até três peças no tabuleiro. Ao fazer a quarta jogada, sua peça mais antiga será sinalizada e removida depois do próximo movimento.</p>
            <video className="mx-auto mt-5 block h-auto w-[min(100%,224px)] rounded-[3px] border border-[#394866]" autoPlay muted loop playsInline>
              <source src="/media/preview.webm" type="video/webm" /><source src="/media/preview.mp4" type="video/mp4" />
            </video>
          </section>
        </div>
      )}
    </>
  );
};
