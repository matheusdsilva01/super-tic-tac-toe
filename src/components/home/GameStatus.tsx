import type { Player } from "@/types/game";
import { PlayX } from "@/components/home/PlayX";
import { Play0 } from "@/components/home/Play0";

interface GameStatusProps {
  currentPlayer: Player;
}

export function GameStatus({ currentPlayer }: GameStatusProps) {
  return (
    <div className="mb-4 flex min-h-[53px] items-center justify-between px-[14px] py-0 shadow-[inset_3px_0_0_#f8d66d] rounded-[3px] border border-[#455579] bg-[#192541] max-sm:min-h-[48px] max-sm:px-[10px]" aria-live="polite">
      <span className="flex items-center gap-[9px] text-[12px] text-[#d3dbed]">
        <strong className="font-[650] text-white">Vez de</strong>
        <span className="flex items-center [&>svg]:h-6 [&>svg]:w-6 [&>svg]:stroke-[2.5]">
          {currentPlayer.value === "X" ? <PlayX size={25} /> : <Play0 size={25} />}
        </span>
      </span>
      <span className="flex items-center gap-[7px] font-mono text-[8px] font-bold tracking-[.08em] text-[#f8d66d] uppercase before:h-[6px] before:w-[6px] before:bg-current before:shadow-[0_0_8px_currentColor] before:content-[''] max-sm:text-[7px]">Jogador ativo</span>
    </div>
  );
}
