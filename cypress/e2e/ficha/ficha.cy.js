const ficha = 'https://www.gutenberg.org/ebooks/55752';

describe('Project Gutenberg - Ficha do livro', () => {
  beforeEach(() => {
    cy.visit(ficha);
  });

  it('06. exibe o título Dom Casmurro ao abrir a ficha', () => {
    cy.contains('h1', /Dom Casmurro/i).should('be.visible');
  });

  it('07. identifica Machado de Assis como autor na ficha', () => {
    cy.contains('th', /^Author$/).closest('tr').within(() => {
      cy.contains('td a', /Machado de Assis/i).should('be.visible');
    });
  });

  it('08. identifica o português como idioma do livro', () => {
    cy.contains('th', /^Language$/).closest('tr').within(() => {
      cy.contains('td', 'Portuguese').should('be.visible');
    });
  });

  it('09. exibe o número 55752 no campo eBook-No.', () => {
    cy.contains('th', /^eBook-No\.$/).closest('tr')
      .find('td').should('have.text', '55752');
  });

  it('10. abre o catálogo do autor pelo link da ficha', () => {
    cy.contains('th', /^Author$/).closest('tr').within(() => {
      cy.contains('td a', /Machado de Assis/i).click();
    });

    cy.location('pathname').should('eq', '/ebooks/author/9685');
    cy.contains('a[href="/ebooks/55752"]', /Dom Casmurro/i)
      .should('be.visible');
  });
});