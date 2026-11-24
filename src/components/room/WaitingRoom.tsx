"use client";

import { Check, Copy, Link2, Radio, Users } from "lucide-react";
import { useOrigin } from "@/hooks/useOrigin";
import type { ConnectionStatus } from "@/types/multiplayer";
import { useState } from "react";

interface WaitingRoomProps {
  roomId: string;
  mySymbol: "X" | "0" | null;
  connectionStatus: ConnectionStatus;
}

export function WaitingRoom({
  roomId,
  mySymbol,
  connectionStatus,
}: WaitingRoomProps) {
  const [copied, setCopied] = useState(false);
  const origin = useOrigin();
  const roomUrl = `${origin}/room/${roomId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(roomUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Falha ao copiar o link. Por favor, copie manualmente: " + roomUrl);
    }
  };

  const connectionLabel = {
    connecting: "Conectando ao servidor",
    connected: "Sala online · aguardando jogador",
    disconnected: "Conexão interrompida",
  }[connectionStatus];

  return (
    <div className="grid min-h-[calc(100dvh-78px)] place-items-center px-6 py-8.5 max-md:min-h-[calc(100dvh-70px)] max-sm:min-h-[calc(100dvh-64px)] max-sm:px-3 max-sm:py-5.75">
      <section
        className="w-[min(100%,540px)] rounded-[5px] border border-[#34415f] bg-[linear-gradient(145deg,rgba(20,29,49,.98),rgba(15,21,37,.98))] p-6.25 shadow-[5px_5px_0_#070a13,0_22px_65px_rgba(0,0,0,.25)] max-sm:p-[18px_14px]"
        aria-labelledby="waiting-title"
      >
        <div className="flex items-center justify-between gap-2.5">
          <span className="m-0 font-mono text-[9px] font-semibold tracking-[.13em] text-[#8998b8] max-sm:text-[7px]">
            LOBBY PRIVADO · {roomId.slice(0, 6).toUpperCase()}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-[3px] border px-2 py-1.5 font-mono text-[8px] font-bold tracking-[.06em] ${connectionStatus === "connected" ? "border-[#81efb54d] text-[#81efb5]" : connectionStatus === "connecting" ? "border-[#394866] text-[#f8d66d]" : "border-[#fb71854d] text-[#fb7185]"}`}
          >
            <Radio size={13} aria-hidden="true" />
            {connectionStatus === "connected"
              ? "ONLINE"
              : connectionStatus === "connecting"
                ? "CONECTANDO"
                : "OFFLINE"}
          </span>
        </div>
        <div className="my-6.5 flex h-8.25 items-end gap-1" aria-hidden="true">
          <span className="h-2 w-2 animate-[pixel-bounce_850ms_steps(2,end)_infinite] bg-[#67e8f9] shadow-[2px_2px_0_#0a0d18]" />
          <span className="h-2 w-2 animate-[pixel-bounce_850ms_steps(2,end)_infinite] bg-[#67e8f9] shadow-[2px_2px_0_#0a0d18] [animation-delay:110ms]" />
          <span className="h-2 w-2 animate-[pixel-bounce_850ms_steps(2,end)_infinite] bg-[#67e8f9] shadow-[2px_2px_0_#0a0d18] [animation-delay:220ms]" />
          <span className="h-2 w-2 animate-[pixel-bounce_850ms_steps(2,end)_infinite] bg-[#67e8f9] shadow-[2px_2px_0_#0a0d18] [animation-delay:330ms]" />
        </div>
        <p className="mb-2.5 flex items-center gap-2 font-mono text-[9px] font-semibold tracking-[.13em] text-[#f8d66d] before:h-1.75 before:w-1.75 before:bg-[#f8d66d] before:shadow-[0_0_12px_rgba(248,214,109,.8)]">
          A PARTIDA VAI COMEÇAR
        </p>
        <h1
          className="m-0 text-[clamp(31px,7vw,43px)] font-[750] leading-[1.02] tracking-[-.075em] text-white"
          id="waiting-title"
        >
          Aguardando
          <br />
          <span className="text-[#67e8f9]">mais um player.</span>
        </h1>
        <p className="mt-3 mb-5.5 max-w-97.5 text-[11px] leading-[1.75] text-[#9eabc4]">
          Mande o convite para entrar na arena. Assim que seu oponente conectar,
          a partida começa.
        </p>

        <div className="mb-5 grid gap-2">
          <div className="flex min-h-14.5 items-center gap-2.75 rounded-[3px] border border-[#3b4a69] bg-[#19243c] px-2.75 py-2.25 max-sm:gap-2 max-sm:px-2">
            <span className="grid h-8.5 w-8.5 shrink-0 place-items-center rounded-[3px] border border-[#67e8f9] font-mono text-[18px] font-extrabold text-[#67e8f9]">
              {mySymbol === "X" ? "X" : mySymbol === "0" ? "O" : "?"}
            </span>
            <span className="grid flex-1 gap-1">
              <strong className="text-[11px] font-[650] text-[#edf1fc]">
                Você
              </strong>
              <small className="font-mono text-[8px] tracking-[.07em] text-[#8896b2] max-sm:text-[7px]">
                {mySymbol
                  ? `JOGADOR ${mySymbol === "0" ? "O" : mySymbol}`
                  : "ENTRANDO..."}
              </small>
            </span>
            <span className="font-mono text-[8px] font-bold text-[#81efb5] max-sm:text-[7px]">
              PRONTO
            </span>
          </div>
          <div className="flex min-h-14.5 items-center gap-2.75 rounded-[3px] border border-[#3b4a69] bg-[#131b2cb3] px-2.75 py-2.25 max-sm:gap-2 max-sm:px-2">
            <span className="grid h-8.5 w-8.5 shrink-0 place-items-center rounded-[3px] border border-[#fb7185] font-mono text-[18px] font-extrabold text-[#fb7185]">
              ?
            </span>
            <span className="grid flex-1 gap-1">
              <strong className="text-[11px] font-[650] text-[#edf1fc]">
                Oponente
              </strong>
              <small className="font-mono text-[8px] tracking-[.07em] text-[#8896b2] max-sm:text-[7px]">
                AGUARDANDO CONEXÃO
              </small>
            </span>
            <Users size={15} className="text-[#8896b2]" aria-hidden="true" />
          </div>
        </div>

        <label
          className="mb-1.75 block font-mono text-[8px] font-bold tracking-[.13em] text-[#8e9bb6]"
          htmlFor="room-link"
        >
          LINK DA SALA
        </label>
        <div className="flex min-h-11 min-w-0 items-center gap-2.25 rounded-[3px] border border-[#394866] bg-[#0e1423] py-1 pr-1.25 pl-2.75 text-[#8290ac] max-sm:gap-1.5 max-sm:pl-2">
          <Link2 size={15} aria-hidden="true" />
          <input
            id="room-link"
            className="min-w-0 w-full border-0 bg-transparent font-mono text-[9px] text-[#c3cee4] outline-none max-sm:text-[8px]"
            value={origin ? roomUrl : "Carregando link..."}
            readOnly
          />
          <button
            onClick={handleCopy}
            disabled={!origin}
            className="flex min-h-8.25 shrink-0 items-center gap-1.5 rounded-[3px] border border-[#4f638d] bg-[#1b2945] px-2.5 font-mono text-[9px] font-bold text-[#67e8f9] uppercase hover:border-[#67e8f9] hover:bg-[#223553] disabled:cursor-not-allowed disabled:opacity-45 max-sm:gap-1 max-sm:px-1.75 max-sm:text-[8px]"
            type="button"
          >
            {copied ? (
              <Check size={15} aria-hidden="true" />
            ) : (
              <Copy size={15} aria-hidden="true" />
            )}
            {copied ? "Copiado" : "Copiar"}
          </button>
        </div>
        <p
          className="mt-3 mb-0 flex items-center gap-1.75 font-mono text-[9px] text-[#8290aa] before:h-1.5 before:w-1.5 before:bg-current before:content-['']"
          aria-live="polite"
        >
          {connectionLabel}
        </p>
      </section>
    </div>
  );
}
