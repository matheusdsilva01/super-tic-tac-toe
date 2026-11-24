import { AlertTriangle } from "lucide-react";

export function GameInfoPanel() {
  return (
    <aside className="relative flex flex-col justify-between overflow-hidden rounded-[5px] border border-[#34415f] bg-[linear-gradient(145deg,rgba(20,29,49,.98),rgba(15,21,37,.98))] p-[25px] shadow-[5px_5px_0_#070a13,0_22px_65px_rgba(0,0,0,.25)] max-md:min-h-[375px] max-sm:min-h-0 max-sm:rounded-[4px] max-sm:p-[21px_18px]" aria-labelledby="rules-title">
      <div>
        <p className="m-0 font-mono text-[9px] font-semibold tracking-[0.13em] text-[#8998b8]">MANUAL DO JOGADOR · 001</p>
        <h2 className="mt-[17px] mb-[10px] text-[clamp(24px,3vw,34px)] font-[750] leading-[1.08] tracking-[-.07em] text-white" id="rules-title">
          Três peças.<br />Uma linha.<br /><span className="text-[#f8d66d]">Sem apego.</span>
        </h2>
        <p className="m-0 max-w-[320px] text-[11px] leading-[1.75] text-[#a4afc6]">
          O clássico ganhou uma regra nova: suas jogadas mais antigas não ficam para sempre no tabuleiro.
        </p>
        <div className="my-[22px] h-px bg-[#97aee724]" />
        <ol className="grid list-none gap-[15px] p-0 m-0">
          {[
            ["01", "Alterne as jogadas", "X e O se revezam tentando fechar uma linha de três."],
            ["02", "Máximo de 3 marcas", "Cada jogador mantém até três peças no tabuleiro."],
            ["03", "A mais antiga sai", "Ao jogar a quarta peça, a primeira é removida."],
          ].map(([number, title, copy]) => (
            <li className="grid grid-cols-[30px_1fr] items-start gap-[11px]" key={number}>
              <span className="grid h-7 w-7 place-items-center rounded-[3px] border border-[#485779] bg-[#1b2741] font-mono text-[9px] font-bold text-[#f8d66d] shadow-[2px_2px_0_#080b14]">{number}</span>
              <div>
                <strong className="mt-px mb-1 block text-[11px] font-[650] text-[#e7ecf8]">{title}</strong>
                <p className="m-0 text-[10px] leading-[1.6] text-[#9aa7bf]">{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="relative z-[1] mt-[23px] flex items-center gap-2 rounded-[3px] border border-[#fb718540] bg-[#fb718513] p-[11px] text-[9px] leading-[1.55] text-[#e9b5bf]">
        <AlertTriangle size={15} className="shrink-0 text-[#fb7185]" aria-hidden="true" />
        <span>A casa marcada pisca: é a próxima peça a desaparecer.</span>
      </div>
    </aside>
  );
}
