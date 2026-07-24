# 🌸 Kitty Platformer 2D (Browser Game)

Um jogo de plataforma 2D procedural estilo *Super Mario Bros*, desenvolvido para rodar diretamente no navegador. O jogo combina mecânicas clássicas de plataforma com elementos educativos/informativos através de modais interativos e coleta de fauna local.

---

## 📸 Visão Geral do Jogo

* **Protagonista:** Garota com cabelos cacheados, olhos verdes e traje inspirado na Hello Kitty.
* **Ambientação:** Cenário vivo com plataformas de grama/terra, árvores estilizadas, fundo dinâmico em *parallax*, oceano animado e fauna procedural.
* **Objetivo:** Explorar a fase gerada proceduralmente, interagir com os blocos de interrogação para ler mensagens e resgatar animais terrestres ao longo do caminho até alcançar o portal/bandeira final.

---

## 🎮 Mecânicas e Controles

### Controles
* **`Seta Esquerda` / `Seta Direita`:** Movimenta a personagem horizontalmente.
* **`Seta para Cima`:** Realiza o pulo.
* **`Espaço` / `Enter`:** Fecha modais de mensagem e retoma a partida.

### Elementos do Cenário
* ❓ **Blocos de Interrogação:** Pausam o jogo ao serem tocados e exibem um modal estilizado (*glassmorphism*) com textos informativos.
* 🐿️ **Animais Terrestres:** Podem ser coletados no caminho e são contabilizados para o inventário/resumo final.
* 🦅 **Animais Voadores (Pássaros/Borboletas):** Voam pelo céu utilizando curvas senoidais procedurais com variação de velocidade.
* 🐟 **Animais Marinhos (Peixes/Baleias):** Peixes navegam suavemente pela água e baleias/peixes maiores executam saltos em arco parabólico fora d'água.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estrutura e elemento `<canvas>`.
* **CSS3:** Estilização da UI, modais com efeito de vidro (*glassmorphism*) e fontes.
* **JavaScript (Vanilla / ES6+):** 
  * Motor de física 2D simples (gravidade, vetores de velocidade e colisão por AABB).
  * Algoritmos procedurais baseados em tempo e funções trigonométricas (`Math.sin`, `Math.cos`).
  * Arquitetura orientada a constantes centralizadas.

---

## 🧮 Arquitetura e Engenharia do Código

### 1. Centralização de Dados (`GAME_TEXTS`)
Todas as mensagens dos modais, instruções da interface e textos do painel de vitória ficam centralizados no topo do arquivo `script.js` em um único objeto de constantes:

```javascript
const GAME_TEXTS = {
  modals: [
    { id: 1, title: "Dica 1", content: "Sua mensagem aqui..." },
    { id: 2, title: "Dica 2", content: "Outra mensagem aqui..." }
  ],
  ui: {
    completionTitle: "Fase Concluída!",
    finalButton: "Jogar Novamente"
  }
};

```

### 2. Dimensões do Personagem

O *hitbox* e renderização do jogador usam constantes declaradas explicitamente para facilitar o ajuste fino:

```javascript
const PLAYER_WIDTH = 32;
const PLAYER_HEIGHT = 48;

```

### 3. Geração Procedural do Mundo e Movimentos

* **Alcance de Pulo Garantido:** A distância entre plataformas é calculada dinamicamente para garantir que a diferença horizontal ($\Delta X$) e vertical ($\Delta Y$) respeite a física do pulo:

$$\Delta X_{\text{máx}} = v_x \times t_{\text{pulo}}$$


* **Movimentação Orgânica da Fauna:** Os animais utilizam funções matemáticas para simular movimento natural:
* *Voadores:* $y = y_0 + A \cdot \sin(\omega t)$
* *Saltadores Marinhos:* Trajetória parabólica acionada por cronômetro randômico.



---

## 📂 Estrutura do Projeto

```text
├── index.html          # Estrutura principal e elementos de UI/Modal
├── style.css           # Estilos visuais, HUD, transparências e modais
└── script.js           # Motor do jogo, renderização no Canvas, física e lógica

```

---

## 🚀 Como Executar

1. Clone este repositório ou baixe os arquivos.
2. Abra o arquivo `index.html` em qualquer navegador web moderno (Chrome, Firefox, Edge, Safari).
3. Não é necessário instalar dependências nem rodar servidores (Node/npm), pois o projeto foi construído em JavaScript Puro.

---

## 🤖 Prompt Utilizado para Geração (Gemini / AntiGravity)

Caso queira recriar ou estender este projeto usando IA, o prompt mestre utilizado foi:

> **Atue como um desenvolvedor de jogos web sênior e diretor de arte UI/UX.**
> Preciso do código completo (`index.html`, `style.css`, `script.js`) para um jogo 2D de plataforma estilo Mario Bros para navegador (HTML5 Canvas, CSS3 e JS puro, 60 FPS).
> * **Personagem:** Garota de cabelos cacheados, olhos verdes e roupa Hello Kitty. Dimensões explícitas no topo (`PLAYER_WIDTH = 32`, `PLAYER_HEIGHT = 48`).
> * **Mundo e Parallax:** Fundo com camadas (nuvens, árvores, plataformas), oceano com gradiente/ondas e geração procedural de plataformas que respeita a física máxima do salto.
> * **Fauna Procedural:** Animais terrestres em patrulha sobre blocos, peixes/baleias com saltos parabólicos d'água e animais voadores usando equações senoidais (`Math.sin`).
> * **Modais e Mensagens:** Colisão com blocos `?` pausa o jogo e abre modal estilo *glassmorphism*. Todas as mensagens devem ficar num objeto `GAME_TEXTS` no topo do código.
> * **UI/UX e Finalização:** Contador de resgates, barra fina de progresso no topo e painel de vitória no final listando animais coletados com botão "Jogar Novamente".
> 
> 