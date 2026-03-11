/// <reference types="cypress" />

describe('RT1 - Fluxo de Criação de Produto', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve criar um novo produto com sucesso', () => {
    // Clicar no botão "Criar Produto"
    cy.get('[data-testid="create-product-button"]').click();

    // Verificar que está no formulário
    cy.contains('Criar Produto').should('be.visible');

    // Preencher os campos do formulário
    cy.get('[data-testid="product-name-input"]').type('Smartphone');
    cy.get('[data-testid="product-price-input"]').type('1999.99');
    cy.get('[data-testid="product-category-input"]').type('Eletrônicos');

    // Clicar em "Salvar"
    cy.get('[data-testid="save-product-button"]').click();

    // Validar que o novo produto aparece na listagem
    cy.contains('Smartphone').should('be.visible');
    cy.contains('R$ 1999.99').should('be.visible');
    cy.contains('Eletrônicos').should('be.visible');
  });

  it('Deve validar que o produto foi adicionado à lista', () => {
    // Clicar no botão "Criar Produto"
    cy.get('[data-testid="create-product-button"]').click();

    // Preencher os campos
    cy.get('[data-testid="product-name-input"]').type('Tablet');
    cy.get('[data-testid="product-price-input"]').type('899.00');
    cy.get('[data-testid="product-category-input"]').type('Eletrônicos');

    // Salvar
    cy.get('[data-testid="save-product-button"]').click();

    // Verificar que existe mais de um produto na lista (havia 3 iniciais)
    cy.get('[data-testid^="product-row-"]').should('have.length.greaterThan', 3);
  });
});

