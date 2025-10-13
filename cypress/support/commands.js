Cypress.Commands.add('login', (usuario, senha) => {
    cy.get('#username').type(usuario)
    cy.get('#password').type(senha, {log: false})
    cy.get('.woocommerce-form > .button').click()
});

Cypress.Commands.add('adicionarProduto', (indice, cor, tamanho) => {
  // Seleciona o produto pelo índice
  cy.get('.product-block.grid').eq(indice).click()

  // Seleciona a cor, se fornecida
  if (cor) {
    cy.get(`.button-variable-item-${cor}`).click({ force: true })
    cy.get(`.button-variable-item-${cor}`).click({ force: true })
  }

  // Seleciona o tamanho numérico, se fornecido
  if (tamanho) {
    // Convertendo tamanho para string, caso seja número
    cy.get(`.button-variable-item-${tamanho}`).click({ force: true })
    cy.get(`.button-variable-item-${tamanho}`).click({ force: true })
  }

  // Adiciona ao carrinho
  cy.get('.single_add_to_cart_button').click()

  // Verifica mensagem de sucesso
  cy.get('.woocommerce-message')
    .should('contain', 'foi adicionado no seu carrinho')

  // Volta para a loja ou página principal
  cy.get('#primary-menu > .menu-item-629 > a').click()
})



