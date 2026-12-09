describe('Project Gutenberg', () => {
  it('exibe a página de Dom Casmurro', () => {
    cy.visit('https://www.gutenberg.org/ebooks/55752');
    cy.contains('h1', /Dom Casmurro/i).should('be.visible');
  });

  it('encontra Dom Casmurro pela busca e abre a página do livro', () => {
    cy.visit('https://www.gutenberg.org/');

    cy.get('input[placeholder="Quick search"]')
        .should('be.visible')
        .type('Dom Casmurro{enter}');

    cy.contains('a[href="/ebooks/55752"]', /Dom Casmurro/i)
        .should('be.visible')
        .click();

    cy.location('pathname').should('eq', '/ebooks/55752');
    cy.contains('h1', /Dom Casmurro/i).should('be.visible');
    });
});