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
    <main className="site-shell">
      <Header />
      {!showGame ? (
        <WaitingRoom roomId={roomId} mySymbol={mySymbol} connectionStatus={connectionStatus} />
      ) : (
        <div className="page-main">
          <section className="page-intro">
            <div>
              <p className="eyebrow">VERSUS ONLINE · SALA {roomId.slice(0, 6).toUpperCase()}</p>
              <h1 className="page-title">Duelo <span>ao vivo.</span></h1>
            </div>
            <p className="page-description">O outro lado está conectado. Agora é estratégia, timing e três peças no tabuleiro.</p>
          </section>
          <div className="game-layout">
            <section className="game-panel" aria-label="Partida online">
              <div className="game-panel-top">
                <div>
                  <p className="panel-kicker">MULTIPLAYER · AO VIVO</p>
                  <h2 className="panel-title">Duelo online</h2>
                </div>
                <span className="match-tag"><span className="online-indicator" /> CONECTADO</span>
              </div>
              <MultiplayerGameStatus
                currentPlayer={currentPlayer}
                mySymbol={mySymbol}
                isMyTurn={isMyTurn}
              />
              <div className="board-wrap">
                <Board
                  board={board}
                  lowestMoveIndex={getLowestMoveIndex()}
                  onSquareClick={play}
                  disabled={!isMyTurn || !opponentConnected}
                />
              </div>
              <div className="game-panel-bottom">
                <span className="move-hint">
                  <span className="move-hint-dot" aria-hidden="true" />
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
