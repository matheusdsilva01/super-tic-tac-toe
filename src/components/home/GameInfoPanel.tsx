import { AlertTriangle } from "lucide-react";

export function GameInfoPanel() {
  return (
    <aside className="rules-panel" aria-labelledby="rules-title">
      <div>
        <p className="panel-kicker">MANUAL DO JOGADOR · 001</p>
        <h2 className="rules-heading" id="rules-title">
          Três peças.<br />
          Uma linha.<br />
          <span>Sem apego.</span>
        </h2>
        <p className="rules-description">
          O clássico ganhou uma regra nova: suas jogadas mais antigas não ficam
          para sempre no tabuleiro.
        </p>
        <div className="rule-divider" />
        <ol className="rule-steps">
          <li className="rule-step">
            <span className="rule-number">01</span>
            <div>
              <strong>Alterne as jogadas</strong>
              <p>X e O se revezam tentando fechar uma linha de três.</p>
            </div>
          </li>
          <li className="rule-step">
            <span className="rule-number">02</span>
            <div>
              <strong>Máximo de 3 marcas</strong>
              <p>Cada jogador mantém até três peças no tabuleiro.</p>
            </div>
          </li>
          <li className="rule-step">
            <span className="rule-number">03</span>
            <div>
              <strong>A mais antiga sai</strong>
              <p>Ao jogar a quarta peça, a primeira é removida.</p>
            </div>
          </li>
        </ol>
      </div>
      <div className="rule-note">
        <AlertTriangle size={15} aria-hidden="true" />
        <span>A casa marcada pisca: é a próxima peça a desaparecer.</span>
      </div>
    </aside>
  );
}
