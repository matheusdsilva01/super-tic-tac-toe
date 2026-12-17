# Instruções para agentes

## Convenções

- Mantenha o idioma da interface e da documentação em português do Brasil, salvo quando o contexto pedir outro idioma.
- Siga a estrutura existente: rotas em `src/app`, componentes em `src/components`, lógica reutilizável em `src/hooks`, integrações HTTP em `src/api` e tipos em `src/types`.
- Use TypeScript e os componentes/utilitários já presentes antes de introduzir dependências ou abstrações novas.
- Preserve o layout responsivo, os estados acessíveis dos controles e o tema visual escuro com detalhes ciano, amarelos e rosas.
- Não inclua valores de `.env` em código, documentação ou logs. Configure endpoints públicos via `NEXT_PUBLIC_API_URL` e `NEXT_PUBLIC_WS_URL`.
- Ao alterar regras do jogo, mantenha coerência entre estado local, multiplayer e instruções apresentadas na interface e no README.

## Validação

- Para mudanças de interface ou lógica, execute `npm run lint` e, quando a alteração afetar compilação ou rotas, `npm run build`.
- Informe quais verificações foram executadas e seus resultados. Não descreva comandos planejados como concluídos.
- Não adicione testes ou dependências sem necessidade para a mudança solicitada.
