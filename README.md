# Product Manager - Sistema de Gerenciamento de Produtos

Aplicação web simples em React para gerenciamento de produtos com operações CRUD completas.

## 🚀 Funcionalidades

- **Listagem de Produtos**: Exibe todos os produtos em formato de tabela
- **Criar Produto**: Formulário para adicionar novos produtos
- **Editar Produto**: Modificação de produtos existentes
- **Excluir Produto**: Remoção de produtos com confirmação
- **Navegação**: Menu para alternar entre páginas "Produtos" e "Sobre"

## 📋 Requisitos

- Node.js 18+
- npm ou yarn

## 🛠️ Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/product-manager.git

# Entre no diretório
cd product-manager

# Instale as dependências
npm install
```

## ▶️ Executando a Aplicação

```bash
# Iniciar servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## 🧪 Executando os Testes E2E

```bash
# Executar testes Cypress (modo headless)
npm run test:e2e

# OU abrir o Cypress em modo interativo
npm run test:e2e:open
```

## 📁 Estrutura do Projeto

```
product-manager/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Componente de navegação
│   │   ├── ProductList.tsx     # Lista de produtos em tabela
│   │   ├── ProductForm.tsx     # Formulário de criação/edição
│   │   └── ConfirmModal.tsx    # Modal de confirmação de exclusão
│   ├── pages/
│   │   ├── ProductsPage.tsx   # Página principal de produtos
│   │   └── AboutPage.tsx       # Página sobre
│   ├── App.tsx                 # Componente principal com rotas
│   ├── main.tsx                # Ponto de entrada
│   └── types.ts                # Definições de tipos TypeScript
├── cypress/
│   └── e2e/
│       ├── product-create.cy.ts # Testes de criação
│       ├── product-edit.cy.ts  # Testes de edição
│       ├── product-delete.cy.ts# Testes de exclusão
│       └── navigation.cy.ts    # Testes de navegação
├── cypress.config.ts           # Configuração do Cypress
├── package.json
└── SPEC.md                     # Especificação do projeto
```

## ✅ Testes Implementados

| Teste | Descrição |
|-------|-----------|
| RT1 | Fluxo de Criação de Produto |
| RT2 | Fluxo de Edição de Produto |
| RT3 | Fluxo de Exclusão de Produto |
| RT4 | Fluxo de Navegação pelo Menu |

## 🎯 data-testid Utilizados

- `create-product-button` - Botão criar produto
- `product-row-{id}` - Linha de produto
- `edit-product-button-{id}` - Botão editar
- `delete-product-button-{id}` - Botão excluir
- `product-name-input` - Campo nome
- `product-price-input` - Campo preço
- `product-category-input` - Campo categoria
- `save-product-button` - Botão salvar
- `cancel-product-button` - Botão cancelar
- `menu-products` - Menu produtos
- `menu-about` - Menu sobre
- `confirm-delete-button` - Confirmar exclusão
- `cancel-delete-button` - Cancelar exclusão

## 📄 Licença

MIT

