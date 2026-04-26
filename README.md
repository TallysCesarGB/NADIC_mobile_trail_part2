# 🪖 UTI dos Capacetes

Aplicativo mobile de e-commerce especializado em capacetes e acessórios para motociclistas, desenvolvido com **React Native** e **Expo Router**.

---

## 📱 Visão Geral

UTI dos Capacetes é um app de loja virtual com navegação em abas, carrinho funcional, lista de favoritos e perfil do usuário. O design segue uma identidade visual escura com acentos em vermelho, voltada para o público motociclista.

---

## 🗂 Estrutura do Projeto

```
├── app/
│   ├── _layout.tsx        # Navegação em abas + Context global (carrinho e favoritos)
│   ├── index.tsx          # Tela principal — catálogo de produtos
│   ├── favorites.tsx      # Tela de favoritos
│   ├── profile.tsx        # Tela de perfil (acessada via avatar no header)
│   └── cart/
│       ├── _layout.tsx    # Layout da rota cart
│       └── index.tsx      # Tela do carrinho
├── assets/
├── components/
├── uti-theme.ts           # Paleta de cores centralizada
├── app.json
└── tsconfig.json
```

---

## 🧭 Navegação

O app usa **Expo Router** com uma tab bar de 3 abas:

| Aba         | Rota        | Descrição                                    |
| ----------- | ----------- | -------------------------------------------- |
| 🏪 Loja     | `index`     | Catálogo com busca e filtro por categoria    |
| ♡ Salvos    | `favorites` | Lista de produtos favoritados                |
| 🛒 Carrinho | `cart`      | Itens adicionados com controle de quantidade |

O **Perfil** não tem aba própria — é acessado tocando no avatar no canto superior direito da tela Loja, usando `router.push("/profile")`.

---

## 🔄 Estado Global

O estado compartilhado entre telas é gerenciado via **React Context** (`StoreContext`) definido no `_layout.tsx`, usando `useState` simples — sem bibliotecas externas.

### O contexto expõe:

```ts
// Carrinho
cartItems: CartItem[]
addToCart(item)       // adiciona ou incrementa qty se já existir
updateQty(id, delta)  // +1 / -1, remove automaticamente se qty chegar a 0
isInCart(id)          // boolean
cartCount             // total de unidades no carrinho

// Favoritos
favorites: FavoriteItem[]
toggleFavorite(item)  // adiciona se não existe, remove se existe
isFavorite(id)        // boolean
```

### Como consumir em qualquer tela:

```tsx
import { useStore } from "./_layout";

const { addToCart, isInCart, toggleFavorite, isFavorite } = useStore();
```

---

## 🛍 Telas

### `index.tsx` — Catálogo (Loja)

- Lista de 15 produtos com `FlatList`
- Busca por nome e descrição em tempo real
- Filtro por categoria (`Todos`, `Capacetes`, `Acessórios`, `Proteção`, `Tecnologia`)
- Cada card tem botão **+ Carrinho** e botão **♡ Favoritar**
- Avatar no header navega para o Perfil

### `favorites.tsx` — Salvos

- Lê diretamente do `StoreContext`
- Botão **+ Carrinho** reflete se o item já foi adicionado
- Botão **Remover** chama `toggleFavorite` para dessalvar
- Estado vazio com ilustração quando não há favoritos

### `cart/index.tsx` — Carrinho

- Lê diretamente do `StoreContext`
- Controles de quantidade (`+` / `−`) por item
- Botão 🗑 remove o item quando `qty === 1` e o usuário decrementa
- Subtotal calculado dinamicamente
- Botão **Finalizar Pedido** no rodapé fixo
- Estado vazio com ilustração quando carrinho está vazio

### `profile.tsx` — Perfil

- Acessado via `router.push("/profile")` a partir do avatar na Loja
- Botão `‹` para voltar com `router.back()`
- Stats **dinâmicos** que refletem o estado real: itens no carrinho, favoritos e total em compras
- Menu de navegação com `FlatList` (Meus Pedidos, Endereços, Pagamentos, Notificações, Ajuda)

---

## 🎨 Tema

Toda a paleta está centralizada em `uti-theme.ts`:

```ts
export const colors = {
  brand: {
    red: "#E82020",
    redDark: "#B01818",
    redLight: "#FF3333",
  },
  neutral: {
    black: "#0A0A0A",
    darkGray: "#141414",
    medGray: "#1E1E1E",
    lightGray: "#2A2A2A",
    border: "#333333",
    textMuted: "#888888",
    textSecondary: "#BBBBBB",
    white: "#FFFFFF",
  },
};
```

---

## 🔧 Tab Bar

Ícones feitos com `react-native-svg` (sem dependência de biblioteca de ícones). A tab bar exibe **badges** numéricos sobre os ícones de Salvos e Carrinho quando há itens.

```tsx
// Badge aparece automaticamente quando há itens
badge={cartCount || undefined}
badge={favorites.length || undefined}
```

> ⚠️ **Atenção:** o `name` da aba do carrinho deve ser `"cart"`, não `"cart/index"`. O Expo Router resolve o `index.tsx` automaticamente dentro da pasta.

---

## 📦 Principais Dependências

| Pacote                           | Uso                            |
| -------------------------------- | ------------------------------ |
| `expo-router`                    | Navegação baseada em arquivos  |
| `react-native-svg`               | Ícones vetoriais da tab bar    |
| `react-native-safe-area-context` | SafeAreaView em todas as telas |

---

## 🚀 Como Rodar

```bash
# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npx expo start

# Rodar no Android
npx expo run:android

# Rodar no iOS
npx expo run:ios
```

---

## 📝 Observações de Desenvolvimento

- O estado é **resetado** ao fechar o app — não há persistência local. Para adicionar persistência, considere `AsyncStorage` ou `expo-secure-store`.
- Os dados de produtos são **mock** — para conectar a uma API, substitua o array `initialProducts` em `index.tsx` por uma chamada `fetch`/`axios`.
- O perfil usa dados **hardcoded** (`Mototista da Silva`) — pronto para integrar com autenticação.
