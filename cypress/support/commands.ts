/// <reference types="cypress" />

export {}; // Make this file a module

declare global {
  namespace Cypress {
    interface Chainable {
      // Add custom commands here if needed
    }
  }
}

// Example custom command (not required but useful for extensions)
// cy.login('admin', 'password')

