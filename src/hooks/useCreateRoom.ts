"use client";

import { useRef, useState } from "react";
import { createRoom as createRoomRequest, RoomCreationError } from "@/api/rooms";

const ERROR_MESSAGES: Record<RoomCreationError["reason"], string> = {
  network: "Falha de comunicação ao criar a sala. Tente novamente.",
  "http-status": "Não foi possível criar a sala. Tente novamente.",
  "invalid-response": "O servidor retornou uma resposta inválida. Tente novamente.",
  "invalid-id": "O servidor retornou uma sala inválida. Tente novamente.",
};

export function useCreateRoom() {
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isCreatingRef = useRef(false);

  async function createRoom(): Promise<string | null> {
    if (isCreatingRef.current) return null;

    isCreatingRef.current = true;
    setIsCreating(true);
    setError(null);

    try {
      return await createRoomRequest();
    } catch (error) {
      setError(
        error instanceof RoomCreationError
          ? ERROR_MESSAGES[error.reason]
          : ERROR_MESSAGES.network,
      );
      return null;
    } finally {
      isCreatingRef.current = false;
      setIsCreating(false);
    }
  }

  return { createRoom, isCreating, error };
}
