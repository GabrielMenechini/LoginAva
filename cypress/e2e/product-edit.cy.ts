/// <reference types="cypress" />

describe('RT2 - Fluxo de Edição de Produto', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve editar um produto existente', () => {
    // Clicar no botão "Editar" do primeiro produto
    cy.get('[data-testid^="edit-product-button-"]').first().click();

    // Verificar que está no formulário de edição
    cy.contains('Editar Produto').should('be.visible');

    // Alterar o nome do produto
    cy.get('[data-testid="product-name-input"]').clear().type('Notebook Editado');

    // Clicar em "Salvar"
    cy.get('[data-testid="save-product-button"]').click();

    // Validar que a alteração aparece na listagem
    cy.contains('Notebook Editado').should('be.visible');
  });

  it('Deve editar o preço de um produto', () => {
    // Clicar no botão "Editar" do primeiro produto
    cy.get('[data-testid^="edit-product-button-"]').first().click();

    // Alterar o preço
    cy.get('[data-testid="product-price-input"]').clear().type('3500.00');

    // Salvar
    cy.get('[data-testid="save-product-button"]').click();

    // Validar que o novo preço aparece na listagem
    cy.contains('R$ 3500.00').should('be.visible');
  });
});

