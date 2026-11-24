import type { Board as BoardType } from "@/types/game";
import { Square } from "@/components/home/Square";

interface BoardProps {
  board: BoardType;
  lowestMoveIndex: number | null;
  onSquareClick: (index: number) => void;
  disabled?: boolean;
}

export function Board({
  board,
  lowestMoveIndex,
  onSquareClick,
  disabled = false,
}: BoardProps) {
  return (
    <div className="board-grid" role="group" aria-label="Tabuleiro do jogo da velha">
      {board.map((square, index) => (
        <Square
          key={index}
          value={square}
          isAboutToExpire={lowestMoveIndex === index}
          disabled={disabled || !!square}
          onClick={() => onSquareClick(index)}
          label={`Casa ${index + 1}`}
        />
      ))}
    </div>
  );
}
