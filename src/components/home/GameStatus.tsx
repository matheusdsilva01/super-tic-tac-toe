import type { Player } from "@/types/game";
import { PlayX } from "@/components/home/PlayX";
import { Play0 } from "@/components/home/Play0";

interface GameStatusProps {
  currentPlayer: Player;
}

export function GameStatus({ currentPlayer }: GameStatusProps) {
  return (
    <div className="turn-status" aria-live="polite">
      <span className="turn-copy">
        <strong>Vez de</strong>
        <span className="current-mark">
          {currentPlayer.value === "X" ? <PlayX size={25} /> : <Play0 size={25} />}
        </span>
      </span>
      <span className="turn-chip">Jogador ativo</span>
    </div>
  );
}
