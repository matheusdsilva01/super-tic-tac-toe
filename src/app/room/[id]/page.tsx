"use client";

import { use } from "react";
import { Board } from "@/components/home/Board";
import { GameControls } from "@/components/home/GameControls";
import { GameInfoPanel } from "@/components/home/GameInfoPanel";
import { ModalWinner } from "@/components/home/ModalWinner";
import { Header } from "@/components/layout/Header";
import { MultiplayerGameStatus } from "@/components/room/MultiplayerGameStatus";
import { WaitingRoom } from "@/components/room/WaitingRoom";
import { useMultiplayerGame } from "@/hooks/useMultiplayerGame";

export default function RoomPage({ params }: PageProps<"/room/[id]">) {
  const { id: roomId } = use(params);
  const {
    board,
    winner,
    currentPlayer,
    mySymbol,
    isMyTurn,
    opponentConnected,
    connectionStatus,
    play,
    resetBoard,
    getLowestMoveIndex,
  } = useMultiplayerGame(roomId);

  const showGame = opponentConnected && mySymbol;

  return (
    <main className="relative isolate min-h-dvh overflow-hidden">
      <Header />
      {!showGame ? (
        <WaitingRoom
          roomId={roomId}
          mySymbol={mySymbol}
          connectionStatus={connectionStatus}
        />
      ) : (
        <div className="mx-auto w-[calc(100%-48px)] max-w-280 py-12 pb-15.5 max-md:w-[calc(100%-32px)] max-md:py-9 max-md:pb-10 max-sm:w-[calc(100%-24px)] max-sm:py-7.5 max-sm:pb-8">
          <section className="mb-7 flex items-end justify-between gap-6 max-md:mb-6 max-md:block">
            <div>
              <p className="mb-3.25 flex items-center gap-2 font-mono text-[9px] font-semibold tracking-[.13em] text-[#f8d66d] before:h-1.75 before:w-1.75 before:bg-[#f8d66d] before:shadow-[0_0_12px_rgba(248,214,109,.8)]">
                VERSUS ONLINE · SALA {roomId.slice(0, 6).toUpperCase()}
              </p>
              <h1 className="m-0 text-[clamp(36px,5vw,58px)] font-[750] leading-[.98] tracking-[-.075em] text-[#f3f5ff]">
                Duelo{" "}
                <span className="text-[#67e8f9] [text-shadow:3px_3px_0_rgba(42,136,170,.22)]">
                  ao vivo.
                </span>
              </h1>
            </div>
            <p className="mb-1 max-w-68.75 text-[12px] leading-[1.8] text-[#a4afc8] max-md:mt-3.25 max-md:max-w-100">
              O outro lado está conectado. Agora é estratégia, timing e três
              peças no tabuleiro.
            </p>
          </section>
          <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(280px,.85fr)] items-stretch gap-4.5 max-md:grid-cols-1">
            <section
              className="rounded-[5px] border border-[#34415f] bg-[linear-gradient(145deg,rgba(20,29,49,.98),rgba(15,21,37,.98))] p-5.5 shadow-[5px_5px_0_#070a13,0_22px_65px_rgba(0,0,0,.25)] max-sm:p-[16px_13px]"
              aria-label="Partida online"
            >
              <div className="mb-4.5 flex items-center justify-between gap-3.5 max-sm:mb-3.5">
                <div>
                  <p className="m-0 font-mono text-[9px] font-semibold tracking-[.13em] text-[#8998b8] max-sm:text-[7px]">
                    MULTIPLAYER · AO VIVO
                  </p>
                  <h2 className="mt-1.25 mb-0 font-mono text-[13px] font-bold text-[#e8edfb]">
                    Duelo online
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.75 rounded-[3px] border border-[#34415e] px-2.25 py-1.75 font-mono text-[8px] font-bold tracking-[.08em] text-[#aeb9d1] uppercase max-sm:text-[7px]">
                  <span className="h-1.5 w-1.5 bg-[#81efb5] shadow-[0_0_8px_#81efb5]" />
                  CONECTADO
                </span>
              </div>
              <MultiplayerGameStatus
                currentPlayer={currentPlayer}
                mySymbol={mySymbol}
                isMyTurn={isMyTurn}
              />
              <div className="grid min-h-87.5 place-items-center px-0 pt-0.5 pb-4.25 max-sm:min-h-0 max-sm:pb-3.75">
                <Board
                  board={board}
                  lowestMoveIndex={getLowestMoveIndex()}
                  onSquareClick={play}
                  disabled={!isMyTurn || !opponentConnected}
                />
              </div>
              <div className="flex items-center justify-between gap-3.5 border-t border-[#97aee724] pt-3.75 max-sm:flex-col max-sm:items-start">
                <span className="inline-flex items-center gap-2 text-[10px] text-[#9ba8c1]">
                  <span
                    className="h-2 w-2 border border-[#fb7185] bg-[#fb718559] shadow-[2px_2px_0_rgba(251,113,133,.17)]"
                    aria-hidden="true"
                  />
                  Marca piscando = próxima a sair
                </span>
                <GameControls onReset={resetBoard} />
              </div>
            </section>
            <GameInfoPanel />
          </div>
        </div>
      )}
      {winner && <ModalWinner winner={winner} closeModal={resetBoard} />}
    </main>
  );
}
