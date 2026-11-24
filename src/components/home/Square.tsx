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

export function Square({ value, isAboutToExpire, disabled, onClick, label }: SquareProps) {
  const mark = value?.value === "X" ? "X" : value?.value === "0" ? "O" : null;

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={`${label}${mark ? `, ${mark}` : ", vazia"}${isAboutToExpire ? ", será removida no próximo turno" : ""}`}
      className={`relative grid aspect-square place-items-center overflow-hidden rounded-[3px] border border-[#394866] bg-[linear-gradient(145deg,#1a2741,#131c30)] shadow-[inset_0_0_0_2px_rgba(5,9,18,.24),3px_3px_0_#080b14] text-white transition-[transform,border-color,background,box-shadow] duration-120 [&>svg]:h-[48px] [&>svg]:w-[48px] [&>svg]:stroke-[2.2] [&>svg]:drop-shadow-[3px_3px_0_rgba(0,0,0,.35)] max-sm:[&>svg]:h-[39px] max-sm:[&>svg]:w-[39px] ${
        isAboutToExpire
          ? "expiring border-[#fb7185] bg-[#44233c] shadow-[inset_0_0_0_2px_rgba(251,113,133,.14),3px_3px_0_#080b14,0_0_18px_rgba(251,113,133,.18)]"
          : "cursor-pointer enabled:hover:z-[1] enabled:hover:-translate-x-0.5 enabled:hover:-translate-y-0.5 enabled:hover:border-[#f8d66d] enabled:hover:bg-[#202f4d] enabled:hover:shadow-[5px_5px_0_#080b14,0_0_16px_rgba(248,214,109,.13)]"
      } disabled:cursor-default`}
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
