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

export function WaitingRoom({ roomId, mySymbol, connectionStatus }: WaitingRoomProps) {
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
    <div className="grid min-h-[calc(100dvh-78px)] place-items-center px-6 py-[34px] max-md:min-h-[calc(100dvh-70px)] max-sm:min-h-[calc(100dvh-64px)] max-sm:px-3 max-sm:py-[23px]">
      <section className="w-[min(100%,540px)] rounded-[5px] border border-[#34415f] bg-[linear-gradient(145deg,rgba(20,29,49,.98),rgba(15,21,37,.98))] p-[25px] shadow-[5px_5px_0_#070a13,0_22px_65px_rgba(0,0,0,.25)] max-sm:p-[18px_14px]" aria-labelledby="waiting-title">
        <div className="flex items-center justify-between gap-[10px]">
          <span className="m-0 font-mono text-[9px] font-semibold tracking-[.13em] text-[#8998b8] max-sm:text-[7px]">LOBBY PRIVADO · {roomId.slice(0, 6).toUpperCase()}</span>
          <span className={`inline-flex items-center gap-[6px] rounded-[3px] border px-2 py-[6px] font-mono text-[8px] font-bold tracking-[.06em] ${connectionStatus === "connected" ? "border-[#81efb54d] text-[#81efb5]" : connectionStatus === "connecting" ? "border-[#394866] text-[#f8d66d]" : "border-[#fb71854d] text-[#fb7185]"}`}>
            <Radio size={13} aria-hidden="true" />{connectionStatus === "connected" ? "ONLINE" : connectionStatus === "connecting" ? "CONECTANDO" : "OFFLINE"}
          </span>
        </div>
        <div className="my-[26px] flex h-[33px] items-end gap-1" aria-hidden="true">
          <span className="h-2 w-2 animate-[pixel-bounce_850ms_steps(2,end)_infinite] bg-[#67e8f9] shadow-[2px_2px_0_#0a0d18]" />
          <span className="h-2 w-2 animate-[pixel-bounce_850ms_steps(2,end)_infinite] bg-[#67e8f9] shadow-[2px_2px_0_#0a0d18] [animation-delay:110ms]" />
          <span className="h-2 w-2 animate-[pixel-bounce_850ms_steps(2,end)_infinite] bg-[#67e8f9] shadow-[2px_2px_0_#0a0d18] [animation-delay:220ms]" />
          <span className="h-2 w-2 animate-[pixel-bounce_850ms_steps(2,end)_infinite] bg-[#67e8f9] shadow-[2px_2px_0_#0a0d18] [animation-delay:330ms]" />
        </div>
        <p className="mb-[10px] flex items-center gap-2 font-mono text-[9px] font-semibold tracking-[.13em] text-[#f8d66d] before:h-[7px] before:w-[7px] before:bg-[#f8d66d] before:shadow-[0_0_12px_rgba(248,214,109,.8)]">A PARTIDA VAI COMEÇAR</p>
        <h1 className="m-0 text-[clamp(31px,7vw,43px)] font-[750] leading-[1.02] tracking-[-.075em] text-white" id="waiting-title">Aguardando<br /><span className="text-[#67e8f9]">mais um player.</span></h1>
        <p className="mt-3 mb-[22px] max-w-[390px] text-[11px] leading-[1.75] text-[#9eabc4]">Mande o convite para entrar na arena. Assim que seu oponente conectar, a partida começa.</p>

        <div className="mb-5 grid gap-2">
          <div className="flex min-h-[58px] items-center gap-[11px] rounded-[3px] border border-[#3b4a69] bg-[#19243c] px-[11px] py-[9px] max-sm:gap-2 max-sm:px-2">
            <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[3px] border border-[#67e8f9] font-mono text-[18px] font-extrabold text-[#67e8f9]">{mySymbol === "X" ? "X" : mySymbol === "0" ? "O" : "?"}</span>
            <span className="grid flex-1 gap-1"><strong className="text-[11px] font-[650] text-[#edf1fc]">Você</strong><small className="font-mono text-[8px] tracking-[.07em] text-[#8896b2] max-sm:text-[7px]">{mySymbol ? `JOGADOR ${mySymbol === "0" ? "O" : mySymbol}` : "ENTRANDO..."}</small></span>
            <span className="font-mono text-[8px] font-bold text-[#81efb5] max-sm:text-[7px]">PRONTO</span>
          </div>
          <div className="flex min-h-[58px] items-center gap-[11px] rounded-[3px] border border-[#3b4a69] bg-[#131b2cb3] px-[11px] py-[9px] max-sm:gap-2 max-sm:px-2">
            <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[3px] border border-[#fb7185] font-mono text-[18px] font-extrabold text-[#fb7185]">?</span>
            <span className="grid flex-1 gap-1"><strong className="text-[11px] font-[650] text-[#edf1fc]">Oponente</strong><small className="font-mono text-[8px] tracking-[.07em] text-[#8896b2] max-sm:text-[7px]">AGUARDANDO CONEXÃO</small></span>
            <Users size={15} className="text-[#8896b2]" aria-hidden="true" />
          </div>
        </div>

        <label className="mb-[7px] block font-mono text-[8px] font-bold tracking-[.13em] text-[#8e9bb6]" htmlFor="room-link">LINK DA SALA</label>
        <div className="flex min-h-[44px] min-w-0 items-center gap-[9px] rounded-[3px] border border-[#394866] bg-[#0e1423] py-1 pr-[5px] pl-[11px] text-[#8290ac] max-sm:gap-[6px] max-sm:pl-2">
          <Link2 size={15} aria-hidden="true" />
          <input id="room-link" className="min-w-0 w-full border-0 bg-transparent font-mono text-[9px] text-[#c3cee4] outline-none max-sm:text-[8px]" value={origin ? roomUrl : "Carregando link..."} readOnly />
          <button onClick={handleCopy} disabled={!origin} className="flex min-h-[33px] shrink-0 items-center gap-[6px] rounded-[3px] border border-[#4f638d] bg-[#1b2945] px-[10px] font-mono text-[9px] font-bold text-[#67e8f9] uppercase hover:border-[#67e8f9] hover:bg-[#223553] disabled:cursor-not-allowed disabled:opacity-45 max-sm:gap-1 max-sm:px-[7px] max-sm:text-[8px]" type="button">
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}{copied ? "Copiado" : "Copiar"}
          </button>
        </div>
        <p className="mt-3 mb-0 flex items-center gap-[7px] font-mono text-[9px] text-[#8290aa] before:h-[6px] before:w-[6px] before:bg-current before:content-['']" aria-live="polite">{connectionLabel}</p>
      </section>
    </div>
  );
}
