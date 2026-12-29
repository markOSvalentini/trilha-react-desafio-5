describe('blog', () => {
  it('lista os posts na página inicial', () => {
    cy.visit('/');
    cy.get('h1').contains('Blog em NextJS');
    cy.get('main li').should('have.length', 3);
    cy.contains('11 de agosto de 2022');
  });

  it('abre um post com o conteúdo formatado', () => {
    cy.visit('/');
    cy.contains('h2', 'Primeiros passos com Next.js').click();
    cy.location('pathname').should('eq', '/posts/1');
    cy.get('h1').contains('Primeiros passos com Next.js');
    cy.get('.prose h2').contains('Rotas por arquivos');
    cy.get('.prose pre code').should('exist');
  });

  it('responde 404 para um post que não existe', () => {
    cy.request({ url: '/posts/999', failOnStatusCode: false })
      .its('status')
      .should('eq', 404);
  });
});
