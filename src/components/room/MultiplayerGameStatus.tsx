import type { Player } from "@/types/game";
import { PlayX } from "@/components/home/PlayX";
import { Play0 } from "@/components/home/Play0";

interface MultiplayerGameStatusProps {
  currentPlayer: Player;
  mySymbol: "X" | "0";
  isMyTurn: boolean;
}

export function MultiplayerGameStatus({
  currentPlayer,
  mySymbol,
  isMyTurn,
}: MultiplayerGameStatusProps) {
  return (
    <div className="turn-status" aria-live="polite">
      <span className="turn-copy">
        <strong>{isMyTurn ? "Sua vez" : "Vez do oponente"}</strong>
        <span className="current-mark">
          {currentPlayer.value === "X" ? <PlayX size={25} /> : <Play0 size={25} />}
        </span>
      </span>
      <span className="turn-chip">Você é {mySymbol === "X" ? "X" : "O"}</span>
    </div>
  );
}
