import type { Player } from "@/types/game";
import { PlayX } from "@/components/home/PlayX";
import { Play0 } from "@/components/home/Play0";

interface SquareProps {
  value: Player | null;
  isAboutToExpire: boolean;
  disabled: boolean;
  onClick: () => void;
  label: string;
}

export function Square({
  value,
  isAboutToExpire,
  disabled,
  onClick,
  label,
}: SquareProps) {
  const mark = value?.value === "X" ? "X" : value?.value === "0" ? "O" : null;

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={`${label}${mark ? `, ${mark}` : ", vazia"}${isAboutToExpire ? ", será removida no próximo turno" : ""}`}
      className={`game-square${isAboutToExpire ? " expiring" : ""}`}
      onClick={onClick}
    >
      {value?.value === "X" ? (
        <PlayX animation width={48} height={48} />
      ) : value?.value === "0" ? (
        <Play0 animation width={48} height={48} />
      ) : null}
    </button>
  );
}
