/// <reference types="cypress" />

describe('RT3 - Fluxo de Exclusão de Produto', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve excluir um produto com confirmação', () => {
    // Contar produtos antes da exclusão
    cy.get('[data-testid^="product-row-"]').then((rows) => {
      const initialCount = rows.length;

      // Clicar no botão "Excluir" do primeiro produto
      cy.get('[data-testid^="delete-product-button-"]').first().click();

      // Verificar que o modal de confirmação aparece
      cy.contains('Confirmar Exclusão').should('be.visible');
      cy.contains('Tem certeza que deseja excluir').should('be.visible');

      // Confirmar a exclusão
      cy.get('[data-testid="confirm-delete-button"]').click();

      // Validar que o produto não aparece mais na listagem
      cy.get('[data-testid^="product-row-"]').should('have.length', initialCount - 1);
    });
  });

  it('Deve cancelar a exclusão ao clicar em Cancelar', () => {
    // Clicar no botão "Excluir" do primeiro produto
    cy.get('[data-testid^="delete-product-button-"]').first().click();

    // Verificar que o modal aparece
    cy.contains('Confirmar Exclusão').should('be.visible');

    // Clicar em Cancelar
    cy.get('[data-testid="cancel-delete-button"]').click();

    // Validar que o produto ainda está na listagem (modal fechou)
    cy.contains('Confirmar Exclusão').should('not.exist');
  });
});

