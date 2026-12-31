/// <reference types="cypress" />

context('Collapsed paths after data updates', () => {
  const replaceData = data => {
    cy.get('textarea:visible').first().clear().type(JSON.stringify(data), {
      parseSpecialCharSequences: false,
      delay: 0,
    });
  };

  it('applies the current depth to new objects and arrays after replacing data', () => {
    cy.visit('/');
    cy.contains('label', 'deep').next('select').select('2');
    replaceData({ group: { details: { id: 1 }, items: [2] } });

    cy.get('[data-vjs-path="root.group.details"]').should('contain', '{...}');
    cy.get('[data-vjs-path="root.group.items"]').should('contain', '[...]');
    cy.get('[data-vjs-path="root.group.details.id"]').should('not.exist');
  });

  it('keeps an expanded branch open across edits and drops stale collapsed paths', () => {
    cy.visit('/');
    replaceData({ group: { details: { id: 1 }, items: [2] } });
    cy.contains('label', 'deep').next('select').select('2');
    cy.get('[data-vjs-path="root.group.details"] .vjs-tree-brackets').contains('{...}').click();
    cy.get('[data-vjs-path="root.group.details.id"]').should('contain', '1');
    replaceData({ group: { items: 3, details: { id: 4 } } });

    cy.get('[data-vjs-path="root.group.items"]').should('contain', '3');
    cy.get('[data-vjs-path="root.group.details.id"]').should('contain', '4');
  });

  it('reveals matches in a different branch until the search is cleared', () => {
    cy.visit('/');
    cy.contains('.tabs-header-item', 'Search').click();
    replaceData({ group: { first: { id: 'match' }, second: { id: 'other' } } });
    cy.contains('label:visible', 'deep').next('select').select('2');
    cy.get('[data-vjs-path="root.group.second"]').should('contain', '{...}');
    cy.get('.search-input').type('match');
    cy.get('[data-vjs-path="root.group.first.id"] .vjs-highlight').should('contain', 'match');

    replaceData({ group: { second: { id: 'match' } } });
    cy.get('[data-vjs-path="root.group.second.id"] .vjs-highlight').should('contain', 'match');
    cy.get('.search-input').clear();
    cy.get('[data-vjs-path="root.group.second"]').should('contain', '{...}');
  });
});
