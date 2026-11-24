import { RotateCcw } from "lucide-react";
import { HowToPlay } from "@/components/home/HowToPlay";

interface GameControlsProps {
  onReset: () => void;
}

export function GameControls({ onReset }: GameControlsProps) {
  return (
    <div className="flex items-center gap-2 max-sm:w-full">
      <button
        className="flex min-h-8.75 items-center justify-center gap-1.75 rounded-[3px] border border-[#3b4968] bg-[#19233b] px-2.5 text-[#cbd4e8] shadow-[2px_2px_0_#080b14] transition-[transform,border-color,background,color] duration-150 hover:-translate-px hover:border-[#7f91bc] hover:bg-[#202d49] hover:text-white max-sm:flex-1 max-sm:px-1.75 max-sm:text-[8px]"
        onClick={onReset}
        type="button"
      >
        <RotateCcw size={14} aria-hidden="true" />
        Reiniciar
      </button>
      <HowToPlay />
    </div>
  );
}
