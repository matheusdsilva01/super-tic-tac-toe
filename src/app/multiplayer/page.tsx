"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, Plus, Users } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { useCreateRoom } from "@/hooks/useCreateRoom";

export default function MultiplayerPage() {
  const router = useRouter();
  const { createRoom, isCreating, error } = useCreateRoom();

  const handleCreateRoom = async () => {
    const roomId = await createRoom();
    if (roomId) router.push(`/room/${encodeURIComponent(roomId)}`);
  };

  return (
    <main className="relative isolate min-h-dvh overflow-hidden">
      <Header />
      <div className="mx-auto grid min-h-[calc(100dvh-78px)] w-[calc(100%-48px)] max-w-280 content-center items-center justify-items-center px-0 pt-8.75 pb-15.5 max-md:w-[calc(100%-32px)] max-md:min-h-[calc(100dvh-70px)] max-sm:min-h-[calc(100dvh-64px)] max-sm:w-[calc(100%-24px)] max-sm:px-0 max-sm:pt-6 max-sm:pb-7.5">
        <section className="relative w-[min(100%,470px)] overflow-hidden rounded-[5px] border border-[#34415f] bg-[linear-gradient(145deg,rgba(20,29,49,.98),rgba(15,21,37,.98))] p-7.5 shadow-[5px_5px_0_#070a13,0_22px_65px_rgba(0,0,0,.25)] max-sm:p-[23px_19px]">
          <div className="relative z-1 mb-8 flex items-center justify-between max-sm:mb-6.5">
            <span className="grid h-12 w-12 place-items-center rounded-smrder border-[#455578] bg-[#1b2944] text-[#67e8f9] shadow-[3px_3px_0_#080b14]">
              <Users size={24} aria-hidden="true" />
            </span>
            <span className="inline-flex items-center gap-1.75rounded-[3px] border border-[#34415e] px-2.25 py-1.75 font-mono text-[8px] font-bold tracking-[.08em] text-[#aeb9d1] uppercase">
              <span className="h-1.5 w-1.5 bg-[#81efb5] shadow-[0_0_8px_#81efb5]" />
              VERSUS ONLINE
            </span>
          </div>
          <p className="mb-3.25lex items-center gap-2 font-mono text-[9px] font-semibold tracking-[0.13em] text-[#f8d66d] before:h-1.75 before:w-1.75 before:bg-[#f8d66d] before:shadow-[0_0_12px_rgba(248,214,109,.8)]">
            PARTIDA EM TEMPO REAL
          </p>
          <h1 className="m-0 text-[clamp(36px,8vw,48px)] font-[750] leading-[.98] tracking-[-.075em] text-[#f3f5ff]">
            Chame alguém
            <br />
            <span className="text-[#67e8f9] [text-shadow:3px_3px_0_rgba(42,136,170,.22)]">
              pro tabuleiro.
            </span>
          </h1>
          <p className="mt-3.25 mb-0 max-w-85 text-[12px] leading-[1.8] text-[#a4afc8]">
            Crie uma sala privada, compartilhe o link e descubra quem domina a
            regra das três peças.
          </p>
          <div
            className="my-6.25 flex items-center gap-3.5 rounded-[3px] border border-dashed border-[#3c4a69] bg-[rgba(10,15,27,.46)] p-3.5"
            aria-label="Dois jogadores"
          >
            <span className="flex flex-1 items-center gap-2.5 font-mono text-[9px] font-bold tracking-widest text-[#aab6cf]">
              <b className="text-[23px] font-extrabold text-[#67e8f9]">X</b>
              <span>VOCÊ</span>
            </span>
            <span className="font-mono text-[9px] font-extrabold text-[#727f9b]">
              VS
            </span>
            <span className="flex flex-1 items-center justify-end gap-2.5 font-mono text-[9px] font-bold tracking-widest text-[#aab6cf]">
              <b className="text-[23px] font-extrabold text-[#fb7185]">O</b>
              <span>AMIGO</span>
            </span>
          </div>
          <button
            className="flex min-h-12.25 w-full items-center justify-center gap-2.5 rounded-[3px] border border-[#73813e] bg-[#26351f] font-mono text-[11px] font-extrabold tracking-widest text-[#f8d66d] uppercase shadow-[3px_3px_0_#080b14] cursor-pointer transition-[transform,background] duration-120 hover:-translate-x-px hover:-translate-y-px hover:bg-[#344625] disabled:cursor-wait disabled:opacity-70"
            onClick={handleCreateRoom}
            type="button"
            disabled={isCreating}
            aria-busy={isCreating}
          >
            <Plus size={17} aria-hidden="true" />
            {isCreating ? "Criando sala..." : "Criar sala"}
            <ArrowRight size={16} className="ml-auto mr-3" aria-hidden="true" />
          </button>
          {error && (
            <p
              className="mt-3.5 rounded-[3px] border border-[#ff7a7a66] bg-[#5b1c2633] px-3 py-2.5 text-[12px] leading-normal text-[#fb7185]"
              role="alert"
            >
              {error}
            </p>
          )}
          <p className="mt-4.5 mb-0 text-center font-mono text-[8px] font-semibold tracking-[0.13em] text-[#9aa8c3]">
            SEM CADASTRO · LINK PRIVADO · 2 JOGADORES
          </p>
        </section>
        <div className="mt-4.5 flex w-[min(100%,470px)] justify-between gap-3 text-[10px] text-[#8491ad] max-sm:text-[8px]">
          <span className="font-mono text-[8px] font-semibold tracking-[.13em] text-[#f8d66d]">
            01 / 02
          </span>
          <span>Uma sala será criada só para esta partida.</span>
        </div>
      </div>
    </main>
  );
}
