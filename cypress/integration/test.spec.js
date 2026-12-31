/// <reference types="cypress" />

const text = JSON.stringify({ a: 1 });

context('Test', () => {
  it('Can pretty json', () => {
    cy.visit('/');
    cy.get('textarea')
      .first()
      .clear()
      .type(text, { parseSpecialCharSequences: false })
      .should('have.value', text);
    cy.get('[data-vjs-path="root.a"]').should('contain', '1');
  });
});
