# Quizzble Bíblico

Jogo de duelos de conhecimento bíblico em tabuleiro, em português, para jogar sozinho ou com até **4 jogadores em tempo real**. É uma edição temática do [Quizzble](https://github.com/toryu-yudai/quizzble).

**Criado por Daniel Isamu.**

## Os 6 temas

| Tema | O que cai |
|---|---|
| 📜 **Velho Testamento** | criação, patriarcas, Êxodo, leis, juízes, reis, exílio e livros |
| 🧔 **Profetas e Personagens** | profetas maiores e menores, juízes, matriarcas, apóstolos e discípulos |
| 📖 **Versículos** | complete o versículo, descubra o livro ou quem disse |
| ✝️ **Novo Testamento** | Evangelhos, parábolas, milagres, paixão e ressurreição, Atos, cartas e Apocalipse |
| 🎬 **The Chosen (série de TV)** | personagens, episódios, elenco e bastidores da série *The Chosen*. É uma adaptação dramática: as perguntas falam da série, não do texto bíblico literal |
| ⛰️ **Lugares Bíblicos** | cidades, montes, rios, mares, desertos, regiões e jornadas |

São 339 perguntas, cada uma com dificuldade 1 (fácil), 2 (médio) ou 3 (difícil), respostas alternativas aceitas ao digitar e alternativas erradas escritas à mão.

| Tema | Fácil | Médio | Difícil | Total |
|---|---|---|---|---|
| Velho Testamento | 28 | 24 | 7 | 59 |
| Profetas e Personagens | 15 | 35 | 13 | 63 |
| Versículos | 11 | 38 | 14 | 63 |
| Novo Testamento | 23 | 23 | 11 | 57 |
| The Chosen | 11 | 15 | 19 | 45 |
| Lugares Bíblicos | 13 | 23 | 16 | 52 |

Pegadinha: 15 perguntas **“Quem disse isso?”** misturam frases da banda Linkin Park com versículos reais; a banda aparece como resposta ou como alternativa, para ninguém adivinhar pelo formato.

## Modos de jogo

- **Tabuleiro (solo ou multiplayer):** role o dado, escolha a direção e responda à pergunta do tema da casa. Há casas de Bônus (❤️ ganha vida), Desafio (⚔️ todos respondem, vence quem acertar primeiro) e Sorte (❓). Quem perde todas as vidas é reprovado, e vence o último de pé.
- **Tabuleiro personalizado:** o anfitrião escolhe quantas casas de cada tema.
- **Modo Relâmpago ⚡:** perguntas fáceis e médias de todos os temas, 10 segundos cada. Erre uma e a sequência acaba.
- **Modo Versículos 📖:** só perguntas de versículos, 15 segundos cada.

## Rodar localmente

```bash
npm install
npm start          # http://localhost:3000
npm test           # banco + servidor em modo teste + testes de socket
```

## Publicar no Render

O repositório já tem um `render.yaml` (Blueprint):

1. No Render, clique em **New → Blueprint** e escolha este repositório.
2. Confirme o serviço `quizzble-biblico` (Node, plano free, `npm install` / `npm start`, deploy automático a cada push).

Ou crie um **Web Service** comum com Build Command `npm install` e Start Command `npm start`.

## Estrutura

- `server.js`: servidor Express + Socket.IO (salas, tabuleiro, turnos, modos rápidos)
- `public/shared/bank.js`: temas, conferência de respostas e alternativas
- `public/shared/q_*.js`: bancos de perguntas (formato `dif|grupo|pergunta|resposta|variantes|erradas`)
- `public/app.js`, `public/index.html`, `public/style.css`: cliente
- `public/personagens.js`: personagens (Pastor, Profetisa, Pescador, Ovelhinha, Rael e Lari)

## Contato e doações

- E-mail: yudaitoryu@gmail.com
- WhatsApp e Pix: 44988507754

Licença MIT.
