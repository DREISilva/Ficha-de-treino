# Crônicas da Jornada

App web gratuito, pensado para celular, que reúne ficha de treino, agenda de tarefas e progressão RPG no mesmo aparelho.

## Recursos

- Treinos na ordem Leg 1, Push 1, Pull 1, Leg 2, Push 2 e Pull 2, com missões numeradas de 01 a 06. Cada exercício mostra o esquema de aquecimento, preparação e séries válidas; as sessões registram carga e repetições realizadas.
- Conclusão individual de cada exercício concede XP e moedas; encerrar a sessão apenas salva o registro no histórico.
- Agenda com tarefas avulsas, recorrentes por dia da semana e hábitos; cada tarefa pode ser editada e excluída.
- Personagem com gênero mulher ou homem, quatro raças e quatro classes; as pessoas humanas são negras nas artes.
- Arma e habilidades variam conforme a classe. Habilidades do herói e técnicas inimigas aparecem nos níveis 50, 100 e 150.
- XP, níveis até 150, moedas, itens, inimigos e mini chefes com recompensas.
- Sem punição por descanso. Dados locais e controles para exportar/restaurar backup JSON.
- Interface e arte pixeladas, com cache para uso offline após abrir o app conectado.

## Prescrição por exercício

- Aquecimento: 20% da carga de trabalho, 3 séries de 15 repetições.
- Preparação: 40% × 1 × 10; 60% × 1 × 8; 80% × 1 × 6.
- Séries válidas: 100% da carga de trabalho, 2 a 3 séries de 6 a 10 repetições.

Os percentuais usam como referência a carga escolhida para as séries válidas, não o máximo de uma repetição.

## Publicar no GitHub Pages

Envie o conteúdo desta pasta para a raiz do repositório e habilite **Settings → Pages → Deploy from a branch → main → /(root)**. O Pages gratuito exige um repositório público; o código publicado ficará visível. Seus registros continuam no armazenamento do navegador e não são enviados ao GitHub.

Para atualizar o app publicado, substitua os arquivos anteriores pelos arquivos desta pasta, incluindo `assets` e `expansion.js`, e faça o commit. Abra o site novamente no mesmo celular e navegador. A atualização preserva os dados guardados pelo app; não use “limpar dados do site”. Exporte um backup antes de atualizações importantes.

## Dados e limites

Não há conta, servidor ou sincronização. O progresso existe somente neste aparelho, navegador e endereço do site. Uma instalação em outro aparelho começa separada; use exportar/restaurar backup para transferir dados. Apagar os dados do navegador pode apagar a ficha e o progresso.

O nível máximo foi elevado de 10 para 150. Na primeira abertura desta versão, o XP antigo é convertido proporcionalmente para preservar o avanço relativo; treinos, sessões e histórico são mantidos. As regras de recompensa e a curva de XP estão descritas em `PRD.md`.

## Arquivos

- `index.html`, `styles.css`, `app.js`: estrutura, visual e ficha de treino.
- `expansion.js`: agenda, tarefas, personagem, RPG e inventário.
- `assets/rpg/`: retratos, armas, inimigos e habilidades em pixel art.
- `service-worker.js`, `manifest.json`, `icon.svg`: instalação e cache offline.

