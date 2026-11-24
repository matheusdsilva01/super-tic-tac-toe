"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useGameState } from "@/hooks/useGameState";
import { useWebSocket } from "@/hooks/useWebSocket";
import type { WSMessage } from "@/types/multiplayer";

export function useMultiplayerGame(roomId: string) {
  const { board, winner, currentPlayer, play, resetBoard, getLowestMoveIndex } =
    useGameState();
  const [mySymbol, setMySymbol] = useState<"X" | "0" | null>(null);
  const [opponentConnected, setOpponentConnected] = useState(false);
  const messageHandlerRef = useRef<(message: WSMessage) => void>(() => {});
  const hasAnnouncedRef = useRef(false);
  const { sendMessage, connectionStatus } = useWebSocket(roomId, (message) => {
    messageHandlerRef.current(message);
  });

  const handleMessage = useCallback(
    (message: WSMessage) => {
      switch (message.type) {
        case "player-joined": {
          setOpponentConnected(true);

          if (!mySymbol) {
            setMySymbol("X");
          }

          sendMessage({ type: "sync-state" });
          break;
        }

        case "sync-state": {
          if (!mySymbol) {
            setMySymbol("0");
          }
          setOpponentConnected(true);
          break;
        }

        case "move": {
          play(message.index);
          break;
        }

        case "reset": {
          resetBoard();
          break;
        }
      }
    },
    [mySymbol, play, resetBoard, sendMessage],
  );

  useEffect(() => {
    messageHandlerRef.current = handleMessage;
  }, [handleMessage]);

  useEffect(() => {
    if (connectionStatus === "connected" && !hasAnnouncedRef.current) {
      sendMessage({ type: "player-joined" });
      hasAnnouncedRef.current = true;
    }
  }, [connectionStatus, sendMessage]);

  const multiplayerPlay = useCallback(
    (index: number) => {
      // Só permite jogar se for minha vez
      const isMyTurn = currentPlayer.value === mySymbol;
      if (!isMyTurn || !opponentConnected) return;

      play(index);
      sendMessage({ type: "move", index });
    },
    [currentPlayer.value, mySymbol, opponentConnected, play, sendMessage],
  );

  const multiplayerReset = useCallback(() => {
    resetBoard();
    sendMessage({ type: "reset" });
  }, [resetBoard, sendMessage]);

  const isMyTurn = currentPlayer.value === mySymbol;

  return {
    board,
    winner,
    currentPlayer,
    mySymbol,
    isMyTurn,
    opponentConnected,
    connectionStatus,
    play: multiplayerPlay,
    resetBoard: multiplayerReset,
    getLowestMoveIndex,
  };
}
