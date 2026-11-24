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
    <div className="waiting-main">
      <section className="waiting-card" aria-labelledby="waiting-title">
        <div className="waiting-card-top">
          <span className="panel-kicker">LOBBY PRIVADO · {roomId.slice(0, 6).toUpperCase()}</span>
          <span className={`connection-pill ${connectionStatus}`}>
            <Radio size={13} aria-hidden="true" />
            {connectionStatus === "connected" ? "ONLINE" : connectionStatus === "connecting" ? "CONECTANDO" : "OFFLINE"}
          </span>
        </div>
        <div className="waiting-pixel" aria-hidden="true"><span /><span /><span /><span /></div>
        <p className="eyebrow">A PARTIDA VAI COMEÇAR</p>
        <h1 className="waiting-title" id="waiting-title">Aguardando<br /><span>mais um player.</span></h1>
        <p className="waiting-description">Mande o convite para entrar na arena. Assim que seu oponente conectar, a partida começa.</p>

        <div className="lobby-players">
          <div className="lobby-player">
            <span className="lobby-mark cyan">{mySymbol === "X" ? "X" : mySymbol === "0" ? "O" : "?"}</span>
            <span><strong>Você</strong><small>{mySymbol ? `JOGADOR ${mySymbol === "0" ? "O" : mySymbol}` : "ENTRANDO..."}</small></span>
            <span className="player-ready">PRONTO</span>
          </div>
          <div className="lobby-player opponent">
            <span className="lobby-mark coral">?</span>
            <span><strong>Oponente</strong><small>AGUARDANDO CONEXÃO</small></span>
            <Users size={15} aria-hidden="true" />
          </div>
        </div>

        <label className="share-label" htmlFor="room-link">LINK DA SALA</label>
        <div className="share-row">
          <Link2 size={15} aria-hidden="true" />
          <input id="room-link" className="share-input" value={origin ? roomUrl : "Carregando link..."} readOnly />
          <button
            onClick={handleCopy}
            disabled={!origin}
            className="copy-button"
            type="button"
          >
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copied ? "Copiado" : "Copiar"}
          </button>
        </div>
        <p className="connection-caption" aria-live="polite">{connectionLabel}</p>
      </section>
    </div>
  );
}
