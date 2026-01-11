# Sistema PDV Fast-Casual

Uma interface moderna de Ponto de Venda construída com Next.js, Tailwind CSS e conceitos Shadcn/UI.

## Funcionalidades
- **UX Moderna**: Interface limpa estilo 2026 com glassmorphism e animações suaves.
- **Otimizado para Toque**: Alvos de toque grandes, rolagem fácil.
- **Carrinho Dinâmico**: Atualizações em tempo real, controles de quantidade.
- **Modo Escuro**: Tema escuro em todo o sistema totalmente suportado.
- **Fluxo de Pagamento**: Pagamento PIX simulado com geração de QR Code.

## Tecnologias
- React / Next.js 15 (App Router)
- Tailwind CSS 4
- Lucide React (Ícones)
- Framer Motion (Animações)

## Como Começar

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Abra [http://localhost:3000](http://localhost:3000)

## Estrutura do Projeto
- `app/globals.css`: Variáveis de tema (Claro/Escuro).
- `components/pdv`: Componentes específicos (ProductCard, CartItem, PaymentModal).
- `components/ui`: Componentes de UI reutilizáveis (Button, Card, Badge, Input).
- `hooks/use-cart.ts`: Lógica do carrinho.
- `lib/data.ts`: Configuração dr dados mockados.
