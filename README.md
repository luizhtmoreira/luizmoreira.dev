# Portfólio — Luiz Henrique Tomaz Moreira

Três versões do mesmo portfólio, para escolher uma. Mesmo conteúdo, três
linguagens visuais.

```bash
npm run dev     # http://localhost:3000
```

A raiz (`/`) é só o índice de comparação — não faz parte do portfólio.

| Rota | Versão | Conceito |
|---|---|---|
| `/v1` | **Instrumentação** | Dark industrial, âmbar de sinal. O site lido como painel de instrumento: hairlines, ticks de medição, numerais grandes. As métricas são o protagonista. IBM Plex Sans / Plex Mono. |
| `/v2` | **Dossiê** | Editorial impresso em papel quente. Capitular, marginália, regra dupla; cada projeto é um estudo de caso e a decisão técnica vira citação de destaque. Instrument Serif / Newsreader. |
| `/v3` | **Grafo** | Dark técnico com teal. O hero é um grafo interativo em canvas — nós são projetos e tecnologias, arestas são o que se repete entre eles. Ecoa o trabalho com RAG e GNNs. Bricolage Grotesque / JetBrains Mono. |

## Conteúdo

Todo o texto vive em `src/content/profile.ts`, bilíngue (`{ pt, en }`). As três
versões consomem o mesmo módulo — editar lá muda as três de uma vez. A
procedência do conteúdo está em `CONTEUDO.md`.

O botão PT/EN no topo de cada versão troca o idioma; a escolha persiste em
`localStorage` e, na primeira visita, segue o idioma do navegador.

## Decisões já tomadas

- Posicionamento de **AI Engineer**, com destaque para Sicoob, Vetor PAS e ContraDito.
- Sem foto, sem CV para download, sem telefone. Contato por email, GitHub e LinkedIn.
- PIBIC omitido de propósito.
- Formatura: 1º semestre de 2029.

## Depois de escolher

A versão escolhida vira a raiz do site e as outras duas saem junto com o índice
de comparação (`src/app/page.tsx`).

## Pendência

O projeto de **Retinopatia Hipertensiva** só existe como notebook no Colab — não
há repositório no GitHub. O notebook local está em
`~/Documents/TEMA/Luiz_Moreira_242028735_Retinopatia_Hipertensiva.ipynb`.
