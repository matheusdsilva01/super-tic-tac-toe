# Super Jogo da Velha

Jogo da velha em modo sobrevivência: cada jogador pode manter até três peças no tabuleiro. Ao colocar a quarta, sua peça mais antiga é removida. Também é possível criar uma sala privada e jogar online em tempo real.

![Tela inicial do Super Jogo da Velha](public/screenshot-home.png)

## Como jogar

- X e O alternam as jogadas.
- Complete uma linha de três para vencer.
- Cada jogador mantém no máximo três peças; a peça mais antiga sai quando uma nova é colocada.
- A casa destacada indica a peça que será removida na próxima jogada daquele jogador.
- Use **Reiniciar** para começar outra partida local.

## Rodar localmente

Requisitos: Node.js 26 ou superior e npm.

```bash
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Multiplayer

O frontend cria salas por HTTP e conecta os jogadores por WebSocket. Esse fluxo usa o backend [apiws](https://github.com/matheusdsilva01/apiws), implementado em Go. Configure os endereços do serviço em `.env.local`:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_WS_URL=ws://localhost:8080/ws
```

O backend disponibiliza `POST /create-room` (status `201`, JSON com um campo `id`) e o endpoint WebSocket em `/ws`, usando o identificador da sala no parâmetro `id`. As salas e conexões são mantidas em memória pelo processo do backend, sem persistência em banco; reiniciar o serviço remove as salas ativas. Consulte o [README do apiws](https://github.com/matheusdsilva01/apiws) para configuração e detalhes do ciclo de vida das salas. Sem configuração, o frontend usa esses endereços locais. Reinicie o servidor de desenvolvimento após alterar variáveis de ambiente.

## Comandos

```bash
npm run dev    # servidor de desenvolvimento
npm run lint   # análise estática com ESLint
npm run build  # build de produção
npm start      # servidor de produção após o build
```

## Estrutura

- `src/app/`: rotas da home, criação de sala e sala online.
- `src/components/`: interface do tabuleiro, controles, regras e salas.
- `src/hooks/`: estado da partida, criação de salas e comunicação WebSocket.
- `src/api/`: chamadas HTTP para o backend de salas.
- `public/`: captura da interface e imagem Open Graph.

## Tecnologias

Next.js 16, React 19, TypeScript, Tailwind CSS 4 e Lucide.
