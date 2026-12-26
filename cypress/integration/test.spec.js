/// <reference types="cypress" />

const text = JSON.stringify({ a: 1 });

context('Test', () => {
  it('applies and clears a collapse rule after mounting', () => {
    cy.visit('/');
    cy.contains('label', 'setPathCollapsible').siblings('input').as('toggle');
    cy.get('.vjs-tree').first().should('contain', 'Daniel');
    cy.get('@toggle').check();
    cy.get('.vjs-tree').first().should('not.contain', 'Daniel').and('contain', 'iPhone X');
    cy.get('@toggle').uncheck();
    cy.get('.vjs-tree').first().should('contain', 'Daniel');
  });

  it('Can pretty json', () => {
    cy.visit('/');
    cy.get('.vjs-tree');

    cy.get('textarea')
      .first()
      .clear()
      // .type('"string"')
      .type(text);
    // .should('have.value', '{"a":1}');
    // cy.get('.vjs-tree')
  });
});
