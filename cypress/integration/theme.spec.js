/// <reference types="cypress" />

context('Example theme', () => {
  it('keeps the example and the tree in sync when the theme changes', () => {
    cy.visit('/');
    cy.get('body').then(body => {
      const startedDark = body.hasClass('dark-mode');
      const checkTheme = dark => {
        const check = dark ? 'have.class' : 'not.have.class';
        cy.get('body').should(check, 'dark-mode');
        cy.get('.example').should(check, 'dark-mode');
        cy.get('.vjs-tree').should(check, 'dark');
      };

      checkTheme(startedDark);
      cy.get('.dark-mode-toggle').click();
      checkTheme(!startedDark);
    });
  });
});
