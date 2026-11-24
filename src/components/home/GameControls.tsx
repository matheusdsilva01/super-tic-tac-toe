import { RotateCcw } from "lucide-react";
import { HowToPlay } from "@/components/home/HowToPlay";

interface GameControlsProps {
  onReset: () => void;
}

export function GameControls({ onReset }: GameControlsProps) {
  return (
    <div className="controls">
      <button className="control-button" onClick={onReset} type="button">
        <RotateCcw size={14} aria-hidden="true" />
        Reiniciar
      </button>
      <HowToPlay />
    </div>
  );
}
