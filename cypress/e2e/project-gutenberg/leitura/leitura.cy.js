const ficha = '/ebooks/55752';
const leitor = '/cache/epub/55752/pg55752-images.html';

describe('Project Gutenberg - Leitura e formatos', () => {
  context('Ações a partir da ficha do livro', () => {
    beforeEach(() => {
      cy.visit(ficha);
    });

    it('11. abre a leitura online pelo botão da ficha', () => {
      cy.get(`a.read-online-button[href="${leitor}"]`)
        .should('be.visible')
        .click();

      cy.location('pathname').should('eq', leitor);
      cy.contains('h1', /^Dom Casmurro$/i).should('be.visible');
    });

    it('12. oferece o livro no formato EPUB3', () => {
      cy.get('a[title="Download EPUB3"]')
        .should('be.visible')
        .and('have.attr', 'href', '/ebooks/55752.epub3.images');
    });

    it('13. oferece o livro em texto simples UTF-8', () => {
      cy.contains('a[title="Download (Plain Text)"]', /Plain Text/i)
        .should('have.attr', 'href', '/ebooks/55752.txt.utf-8');
    });
  });

  context('Navegação no leitor', () => {
    it('14. navega até o índice pelo atalho no início do livro', () => {
      cy.visit(leitor);
      cy.get('a[href="#INDICE"]').first().click();

      cy.location('hash').should('eq', '#INDICE');
      cy.get('h4').contains(/^INDICE$/i).should('be.visible');
    });

    it('15. navega do índice até o segundo capítulo', () => {
      cy.visit(leitor + '#INDICE');
      cy.contains('a[href="#II"]', /^II$/).should('be.visible').click();

      cy.location('hash').should('eq', '#II');
      cy.contains('h4', /^Do livro\.$/i).should('be.visible');
    });
  });
});