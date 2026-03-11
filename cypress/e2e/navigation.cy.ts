/// <reference types="cypress" />

describe('RT4 - Fluxo de Navegação pelo Menu', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve navegar para a página Sobre', () => {
    // Clicar no item de menu "Sobre"
    cy.get('[data-testid="menu-about"]').click();

    // Validar que o conteúdo da página "Sobre" é exibido
    cy.contains('Sobre o Product Manager').should('be.visible');
    cy.contains('O que é o Product Manager?').should('be.visible');
  });

  it('Deve navegar de volta para Produtos a partir de Sobre', () => {
    // Ir para a página Sobre
    cy.get('[data-testid="menu-about"]').click();
    cy.contains('Sobre o Product Manager').should('be.visible');

    // Clicar no item de menu "Produtos"
    cy.get('[data-testid="menu-products"]').click();

    // Validar que a tela de listagem de produtos é exibida
    cy.contains('+ Criar Produto').should('be.visible');
    cy.get('[data-testid^="product-row-"]').should('exist');
  });

  it('Deve manter o menu visível durante a navegação', () => {
    // Verificar que o menu está visível na página inicial
    cy.get('[data-testid="menu-products"]').should('be.visible');
    cy.get('[data-testid="menu-about"]').should('be.visible');

    // Navegar para Sobre
    cy.get('[data-testid="menu-about"]').click();

    // Verificar que o menu ainda está visível
    cy.get('[data-testid="menu-products"]').should('be.visible');
    cy.get('[data-testid="menu-about"]').should('be.visible');
  });

  it('Deve validar o item ativo do menu', () => {
    // Na página inicial, "Produtos" deve estar ativo
    cy.get('[data-testid="menu-products"]').should('have.class', 'active');

    // Navegar para Sobre
    cy.get('[data-testid="menu-about"]').click();

    // "Sobre" deve estar ativo agora
    cy.get('[data-testid="menu-about"]').should('have.class', 'active');
  });
});

