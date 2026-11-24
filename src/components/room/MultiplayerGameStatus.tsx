import type { Player } from "@/types/game";
import { PlayX } from "@/components/home/PlayX";
import { Play0 } from "@/components/home/Play0";

interface MultiplayerGameStatusProps {
  currentPlayer: Player;
  mySymbol: "X" | "0";
  isMyTurn: boolean;
}

export function MultiplayerGameStatus({ currentPlayer, mySymbol, isMyTurn }: MultiplayerGameStatusProps) {
  return (
    <div className="mb-4 flex min-h-[53px] items-center justify-between rounded-[3px] border border-[#455579] bg-[#192541] px-[14px] shadow-[inset_3px_0_0_#f8d66d] max-sm:min-h-[48px] max-sm:px-[10px]" aria-live="polite">
      <span className="flex items-center gap-[9px] text-[12px] text-[#d3dbed]">
        <strong className="font-[650] text-white">{isMyTurn ? "Sua vez" : "Vez do oponente"}</strong>
        <span className="flex items-center [&>svg]:h-6 [&>svg]:w-6 [&>svg]:stroke-[2.5]">
          {currentPlayer.value === "X" ? <PlayX size={25} /> : <Play0 size={25} />}
        </span>
      </span>
      <span className="flex items-center gap-[7px] font-mono text-[8px] font-bold tracking-[.08em] text-[#f8d66d] uppercase before:h-[6px] before:w-[6px] before:bg-current before:shadow-[0_0_8px_currentColor] before:content-[''] max-sm:text-[7px]">
        Você é {mySymbol === "X" ? "X" : "O"}
      </span>
    </div>
  );
}
