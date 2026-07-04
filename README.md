# Σ Memory Game — Six Sigma & Qualidade

Jogo da memória educativo desenvolvido para a disciplina de **Governança de TI** na faculdade de Sistemas da Informação, com o objetivo de ensinar de forma divertida os principais conceitos de **Six Sigma e Qualidade de Processos**.

A proposta é aprender jogando: cada par de cartas relaciona um **termo** ao seu **conceito** — cada combinação correta representa um processo que deu certo, e cada erro, uma oportunidade de melhoria (bem no espírito da melhoria contínua ✨).

## 🎮 Como funciona

1. O jogo apresenta uma tela de introdução explicando os conceitos de Sigma e Qualidade
2. O tabuleiro é montado com **6 pares de cartas** embaralhadas (termo ↔ definição)
3. O jogador vira duas cartas por vez tentando combinar cada termo com sua definição
4. O jogo cronometra o **tempo** e conta o número de **jogadas**
5. Ao encontrar todos os pares, um modal de vitória exibe o desempenho final

### 🃏 Conceitos abordados nas cartas

| Termo | Definição |
|-------|-----------|
| **DMAIC** | Define, Measure, Analyze, Improve, Control |
| **Six Sigma** | 6 sigma = 3.4 defeitos por milhão |
| **Muda** | Desperdício em processos |
| **Kaizen** | Melhoria contínua |
| **Controle** | Gráfico de controle de processos |
| **Qualidade** | Conformidade com especificações |

## 🛠️ Tecnologias

- **Next.js 16** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS** — estilização
- **Radix UI / shadcn/ui** — componentes de interface
- **Lucide React** — ícones

## 📁 Estrutura

```
lsd-game-governanca-ti/
├── app/
│   ├── components/
│   │   ├── into-screen.tsx    # Tela de introdução com explicação do jogo
│   │   ├── memory-game.tsx    # Lógica principal (cartas, timer, jogadas)
│   │   ├── memory-card.tsx    # Componente da carta
│   │   ├── game-status.tsx    # Estatísticas (tempo e jogadas)
│   │   ├── win-modal.tsx      # Modal de vitória
│   │   └── header.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
└── package.json
```

## ▶️ Como executar

Pré-requisito: Node.js instalado

```bash
# Clone o repositório
git clone https://github.com/luanmvcosta0/lsd-game-governanca-ti.git
cd lsd-game-governanca-ti

# Instale as dependências
npm install

# Rode em modo de desenvolvimento
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

## 📚 Conceitos técnicos praticados

- Componentização em React com **Next.js App Router**
- Gerenciamento de estado do jogo com **`useState`** e efeitos com **`useEffect`** (timer, condição de vitória)
- Embaralhamento e lógica de combinação de pares
- Interfaces TypeScript para modelagem das cartas
- Estilização com Tailwind CSS (gradientes, animações e responsividade)

## 🎓 Contexto acadêmico

Projeto desenvolvido como atividade da disciplina de **Governança de TI**, unindo tecnologia e gamificação para reforçar conceitos de qualidade e melhoria contínua de processos.
