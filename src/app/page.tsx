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
    <main className="site-shell">
      <Header />
      <div className="page-main">
        <section className="page-intro">
          <div>
            <p className="eyebrow">ARCADE LOCAL · PLAYER VS PLAYER</p>
            <h1 className="page-title">
              Jogo da velha,<br />
              <span>sem ficar parado.</span>
            </h1>
          </div>
          <p className="page-description">
            O clássico em modo sobrevivência. Faça sua linha antes que suas
            próprias peças saiam do jogo.
          </p>
        </section>

        <div className="game-layout">
          <section className="game-panel" aria-label="Partida local">
            <div className="game-panel-top">
              <div>
                <p className="panel-kicker">MODO CLÁSSICO+ · 01</p>
                <h2 className="panel-title">Partida local</h2>
              </div>
              <span className="match-tag">2 jogadores</span>
            </div>
            <GameStatus currentPlayer={currentPlayer} />
            <div className="board-wrap">
              <Board
                board={board}
                lowestMoveIndex={getLowestMoveIndex()}
                onSquareClick={play}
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
      {winner && <ModalWinner winner={winner} closeModal={resetBoard} />}
    </main>
  );
}
