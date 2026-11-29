# PRD — Crônicas da Jornada

**Versão:** 0.3 — proposta de progressão e combate  
**Data:** 3 de novembro de 2026  
**Status:** Regras centrais e uma curva inicial de progressão definidas para implementação local.

## 1. Resumo

Expandir o atual Caderno de Treino em um app pessoal de tarefas e missões com tema de RPG. A ficha e o histórico de treino continuam como uma área central; uma agenda de tarefas, hábitos, recompensas e progressão do personagem passa a integrar o mesmo app.

O app será pensado para celular, sem mensalidade, conta ou servidor próprio. Os dados ficam no mesmo aparelho e navegador, com exportação e restauração de backup. A direção visual será pixel art original, com referências gerais a RPG de mesa, sem reproduzir personagens, interface, textos ou ilustrações de outro jogo.

## 2. Objetivos

- Reunir ficha de treino, registro de sessões e agenda pessoal em um só lugar.
- Transformar tarefas concluídas em progresso de personagem, níveis, moedas, itens e avanço em missões.
- Ter classes e raças separadas: classe define estilo de combate e equipamento; raça define características da espécie.
- Fazer a experiência funcionar no celular e manter custo de hospedagem inicial em zero.
- Preservar os dados de treino e o progresso existentes durante a expansão.

## 3. Usuário e limites do produto

- Uso individual, em celular, no mesmo aparelho e navegador.
- Idioma: português do Brasil.
- Sem login, sincronização entre aparelhos, grupos, loja com dinheiro real ou assinatura na primeira versão.
- A ausência de conexão não deve impedir o uso depois da primeira carga.
- O usuário precisa poder exportar e restaurar um backup. Os dados locais podem ser perdidos se os dados do site forem apagados ou se o aparelho for perdido.

## 4. Áreas principais

1. **Ficha:** missões Leg, Push e Pull; exercícios com aquecimento progressivo (20% × 3 × 15; 40% × 1 × 10; 60% × 1 × 8; 80% × 1 × 6), séries válidas (100% da carga de trabalho, 2–3 × 6–10), registro manual de séries, carga, repetições e observações.
2. **Agenda:** tarefas avulsas, tarefas recorrentes e hábitos, com visualização de hoje e próximos dias.
3. **Jornada:** personagem, nível, XP, moedas, missões e inimigos.
4. **Inventário:** armas, itens e habilidades compatíveis com a classe escolhida.
5. **Histórico:** sessões de treino e tarefas concluídas.

## 5. Tarefas e agenda

- Cadastrar tarefas avulsas com prazo opcional.
- Cadastrar tarefas recorrentes em dias da semana escolhidos pelo usuário.
- Cadastrar hábitos que podem ser marcados em dias diferentes, sem obrigação de sequência perfeita.
- Editar, adiar, concluir e excluir tarefas.
- Filtrar por hoje, próximas, atrasadas e concluídas.
- A ficha de treino continua aparecendo na agenda como missão de treino; concluir uma sessão atualiza o histórico e concede o progresso de jogo definido para treino.
- As regras de XP e moedas por dificuldade e recorrência serão calibradas antes da implementação, evitando que tarefas repetitivas gerem progresso ilimitado por cliques.

## 6. Personagem: gênero, raça e classe

### 6.1 Apresentação do personagem

- A criação oferece sempre as opções **homem** e **mulher**.
- A escolha de gênero/apresentação não restringe classe, raça ou itens cosméticos.
- As quatro raças iniciais são **Humano, Elfo, Anão e Orc**.
- A raça descreve traços visuais e características próprias da espécie, sem determinar a classe.
- As duas opções humanas serão representadas por personagens negros.
- Cada combinação de raça e gênero terá um retrato original, totalizando oito retratos base. Classe e equipamento serão apresentados separadamente para não exigir uma ilustração diferente para cada combinação.

### 6.2 Classes e arma principal

| Classe | Arma inicial e identidade visual |
|---|---|
| Mago | Cajado |
| Arqueiro | Arco e flecha |
| Guerreiro | Espada |
| Ladrão | Adaga |

O inventário e os itens disponíveis acompanham a classe do personagem. As habilidades também são específicas da classe. As imagens devem mostrar com clareza a classe sem substituir ou alterar os traços da raça.

## 7. Progressão e habilidades

- O limite planejado do personagem é o **nível 150**, substituindo a progressão curta de nível 10 da versão RPG anterior.
- Curva proposta: para avançar do nível `L` ao próximo, exigir `arredondar(35 + 0,4 × (L - 1))` XP. O total fica em torno de 9.625 XP para alcançar o nível 150.
- Referência de ritmo atualizada: cada exercício marcado como concluído concede 5 XP e 1 moeda. O botão de encerrar sessão salva o histórico e não concede XP. Tarefas também podem conceder XP; não há prazo nem penalidade por descanso.
- Cada classe terá três habilidades desbloqueadas nos níveis **50, 100 e 150**.
- As habilidades terão ícones próprios, relacionados visualmente à classe e com maior impacto visual em cada marco.
- Os nomes/ícones abaixo são propostas iniciais; os marcos 50/100/150 são fixos:
  - **Mago:** Raio Arcano, Cúpula Astral, Chuva de Meteoros.
  - **Arqueiro:** Flecha Perfurante, Chuva de Flechas, Tiro Celestial.
  - **Guerreiro:** Impacto de Escudo, Ruptura Sísmica, Muralha Heroica.
  - **Ladrão:** Passo Sombrio, Lâmina Venenosa, Dança das Adagas.
- XP acumulado, nível, classe, raça, inventário e missões devem entrar no backup.
- A expansão deve preservar o XP e os registros atuais. A regra de migração do personagem antigo será definida junto à curva de XP, sem apagar os dados locais existentes.

## 8. Inimigos e mini chefes

- O catálogo visual inicial pode incluir slime, esqueleto guerreiro com espada e escudo, esqueleto arqueiro com arco e flecha, golem e dragão.
- O inimigo de uma missão acompanha o nível atual do herói, limitado ao intervalo 1–150. Cada arquétipo tem valores próprios de vida e dano visual; o sistema não exige salvar um nível separado para cada cópia de inimigo.
- Inimigos também terão três habilidades desbloqueadas nos marcos **50, 100 e 150**, de acordo com seu arquétipo. O esqueleto guerreiro usa técnicas de espada/escudo e o esqueleto arqueiro usa ataques à distância.
- O esqueleto guerreiro e o esqueleto arqueiro são arquétipos distintos, com armas e habilidades próprias.
- Mini chefes aparecem como confrontos de marco nos níveis 50, 100 e 150. Tarefas e treinos concluídos reduzem a vida do inimigo ativo; ao derrotá-lo, o usuário recebe XP, moedas e uma recompensa de classe.
- O confronto é assíncrono e simples: não há combate em tempo real. Inimigos não removem XP, moedas ou progresso do usuário.
- O avanço não deve punir descanso nem reduzir XP por tarefas não concluídas.
- A escala de nível, o HP, a frequência de ataques e as recompensas dos inimigos serão balanceados junto com a curva de XP.

## 9. Recompensas e inventário

- XP e moedas por ocorrência concluída: exercício 5 XP/1 moeda; tarefa leve 5 XP/1 moeda; média 10 XP/2 moedas; importante 15 XP/3 moedas. Encerrar uma sessão de treino não concede uma recompensa adicional.
- Cada ocorrência concede a recompensa uma única vez. Uma tarefa recorrente pode premiar novamente na próxima ocorrência programada; marcar o mesmo hábito várias vezes no mesmo dia não multiplica a recompensa.
- Moedas podem comprar recompensas internas ao jogo, itens e equipamentos disponíveis para a classe.
- Armas base por classe: cajado, arco e flecha, espada e adaga.
- Skills e itens têm imagens originais em pixel art; armas e equipamentos devem ser facilmente reconhecíveis em tamanhos pequenos no celular.
- Não há microtransações, compras reais ou anúncios.
- Recompensas reais ou pessoais podem ser cadastradas pelo usuário, sem exigir pagamento pelo app.

## 10. Direção visual

- Pixel art original com leitura clara em telas pequenas, inspiração ampla em RPGs de mesa e jogos de aventura.
- Retratos base de oito combinações: quatro raças × homem/mulher.
- Humanos com pele negra e cabelo natural/texturizado nos dois retratos.
- Ícones próprios para armas, inventário, habilidades, inimigos e mini chefes.
- Nenhum uso de sprite, layout, logotipo ou personagem copiado do Habitica ou de outra franquia.
- Painéis gerados nesta etapa são referências de conceito; antes de integrar ao app, os elementos usados na interface devem ser preparados como arquivos individuais e revisados em tamanho de celular.
- Painéis de conceito: `conceitos-rpg/retratos-racas-genero.png`, `conceitos-rpg/armas-itens-inimigos.png` e `conceitos-rpg/habilidades-por-classe.png`.

## 11. Dados, privacidade e publicação

- Manter hospedagem estática gratuita, inicialmente no GitHub Pages.
- Salvar agenda, ficha, histórico, personagem, XP, moedas, inventário e missões localmente no navegador.
- Não transmitir registros pessoais para o repositório público.
- Incluir todos os novos dados no backup JSON e preservar o fluxo atual de restauração.
- Fazer migração de versão sem limpar `localStorage`/IndexedDB nem solicitar que o usuário limpe os dados do site.

## 12. Critérios de aceite da expansão

1. O usuário consegue acessar ficha, agenda, jornada, inventário e histórico pelo celular.
2. A agenda aceita tarefas avulsas, recorrentes e hábitos; concluir uma tarefa atualiza XP/recompensas uma única vez por ocorrência.
3. O usuário escolhe homem ou mulher e uma das quatro raças, sem amarrar raça à classe.
4. A seleção da classe oferece Mago, Arqueiro, Guerreiro ou Ladrão e mostra sua arma principal correspondente.
5. O progresso suporta até o nível 150 e reconhece desbloqueios de habilidade nos níveis 50, 100 e 150.
6. Inimigos também reconhecem os marcos 50, 100 e 150; esqueleto guerreiro e esqueleto arqueiro têm visuais e habilidades distintos.
7. Missões e mini chefes avançam com ações concluídas, sem penalizar pausas ou dias de descanso.
8. A arte de humanos apresenta personagens negros nas opções homem e mulher.
9. A atualização mantém ficha, histórico, XP e progresso local existentes e inclui todos os dados novos no backup.
10. O app informa que os dados permanecem no aparelho e não sincronizam automaticamente.

## 13. Regras assumidas para o primeiro balanceamento

As regras seguintes permitem começar a implementação sem exigir sincronização ou serviços pagos. Devem ser verificadas em uso e podem ser recalibradas sem apagar o histórico:

- A ocorrência de uma tarefa avulsa, hábito ou tarefa recorrente só paga uma vez.
- O nível do inimigo acompanha o nível do herói; chefes de marco aparecem nos níveis 50, 100 e 150.
- As recompensas de classe dos chefes são itens internos ao jogo, sem valor monetário.
- Na migração, manter o histórico e preservar a porcentagem de progresso anterior: converter o XP antigo em progresso equivalente na nova curva (`novoXP = arredondar(mínimo(XP antigo / 5.650, 1) × 9.625)`). Guardar o XP anterior nos metadados do backup, nunca apagar dados para reiniciar a jornada e exibir uma mensagem curta sobre a mudança. Um personagem que já completou a campanha anterior continua reconhecido como veterano e começa a nova jornada no nível 150.
- Se a versão anterior ainda não tiver personagem criado, a jornada começa no nível 1 e em 0 XP.

