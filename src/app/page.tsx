"use client";

import { useGameState } from "@/hooks/useGameState";
import { Header } from "@/components/layout/Header";
import { GameStatus } from "@/components/home/GameStatus";
import { Board } from "@/components/home/Board";
import { GameControls } from "@/components/home/GameControls";
import { GameInfoPanel } from "@/components/home/GameInfoPanel";
import { ModalWinner } from "@/components/home/ModalWinner";

export default function Home() {
  const { board, winner, currentPlayer, play, resetBoard, getLowestMoveIndex } =
    useGameState();

  return (
    <main className="relative isolate min-h-dvh overflow-hidden">
      <Header />
      <div className="mx-auto w-[calc(100%-48px)] max-w-[1120px] px-0 py-[48px] pb-[62px] max-md:w-[calc(100%-32px)] max-md:py-[36px] max-md:pb-10 max-sm:w-[calc(100%-24px)] max-sm:py-[30px] max-sm:pb-8">
        <section className="mb-7 flex items-end justify-between gap-6 max-md:mb-6 max-md:block">
          <div>
            <p className="mb-[13px] flex items-center gap-2 font-mono text-[9px] font-semibold tracking-[0.13em] text-[#f8d66d] before:h-[7px] before:w-[7px] before:bg-[#f8d66d] before:shadow-[0_0_12px_rgba(248,214,109,.8)]">
              ARCADE LOCAL · PLAYER VS PLAYER
            </p>
            <h1 className="m-0 max-w-[700px] text-[clamp(36px,5vw,58px)] font-[750] leading-[.98] tracking-[-.075em] text-[#f3f5ff] max-sm:text-[clamp(35px,11vw,47px)]">
              Jogo da velha,<br />
              <span className="text-[#67e8f9] [text-shadow:3px_3px_0_rgba(42,136,170,.22)]">sem ficar parado.</span>
            </h1>
          </div>
          <p className="mb-1 max-w-[275px] text-[12px] leading-[1.8] text-[#a4afc8] max-md:mt-[13px] max-md:max-w-[400px]">
            O clássico em modo sobrevivência. Faça sua linha antes que suas
            próprias peças saiam do jogo.
          </p>
        </section>

        <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(280px,.85fr)] items-stretch gap-[18px] max-md:grid-cols-1">
          <section className="rounded-[5px] border border-[#34415f] bg-[linear-gradient(145deg,rgba(20,29,49,.98),rgba(15,21,37,.98))] p-[22px] shadow-[5px_5px_0_#070a13,0_22px_65px_rgba(0,0,0,.25)] max-sm:p-[16px_13px]" aria-label="Partida local">
            <div className="mb-[18px] flex items-center justify-between gap-[14px] max-sm:mb-[14px]">
              <div>
                <p className="m-0 font-mono text-[9px] font-semibold tracking-[0.13em] text-[#8998b8] max-sm:text-[7px]">MODO CLÁSSICO+ · 01</p>
                <h2 className="mt-[5px] mb-0 font-mono text-[13px] font-bold text-[#e8edfb]">Partida local</h2>
              </div>
              <span className="inline-flex items-center gap-[7px] rounded-[3px] border border-[#34415e] px-[9px] py-[7px] font-mono text-[8px] font-bold tracking-[.08em] text-[#aeb9d1] uppercase max-sm:gap-[5px] max-sm:px-[7px] max-sm:py-[6px] max-sm:text-[7px]">2 jogadores</span>
            </div>
            <GameStatus currentPlayer={currentPlayer} />
            <div className="grid min-h-[350px] place-items-center px-0 pt-[2px] pb-[17px] max-sm:min-h-0 max-sm:pb-[15px]">
              <Board
                board={board}
                lowestMoveIndex={getLowestMoveIndex()}
                onSquareClick={play}
              />
            </div>
            <div className="flex items-center justify-between gap-[14px] border-t border-[#97aee724] pt-[15px] max-sm:flex-col max-sm:items-start">
              <span className="inline-flex items-center gap-2 text-[10px] text-[#9ba8c1]">
                <span className="h-2 w-2 border border-[#fb7185] bg-[#fb718559] shadow-[2px_2px_0_rgba(251,113,133,.17)]" aria-hidden="true" />
                Marca piscando = próxima a sair
              </span>
              <GameControls onReset={resetBoard} />
            </div>
          </section>
          <GameInfoPanel />
        </div>
      </div>
      {winner && <ModalWinner winner={winner} closeModal={resetBoard} />}
    </main>
  );
}
