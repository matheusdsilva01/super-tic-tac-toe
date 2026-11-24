const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
const CREATE_ROOM_URL = new URL("/create-room", API_URL).toString();

export type RoomCreationErrorReason =
  | "network"
  | "http-status"
  | "invalid-response"
  | "invalid-id";

export class RoomCreationError extends Error {
  constructor(readonly reason: RoomCreationErrorReason) {
    super(reason);
    this.name = "RoomCreationError";
  }
}

export async function createRoom(): Promise<string> {
  let response: Response;
  try {
    response = await fetch(CREATE_ROOM_URL, { method: "POST" });
  } catch {
    throw new RoomCreationError("network");
  }

  if (response.status !== 201) {
    throw new RoomCreationError("http-status");
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new RoomCreationError("invalid-response");
  }

  const roomId = (payload as { id?: unknown } | null)?.id;
  if (typeof roomId !== "string" || roomId.trim().length === 0) {
    throw new RoomCreationError("invalid-id");
  }

  return roomId;
}
