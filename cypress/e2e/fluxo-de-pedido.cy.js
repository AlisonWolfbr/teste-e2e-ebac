/// <reference types="cypress" />

context('Fluxo completo de pedido', () => {

  beforeEach(() => {
    cy.visit('http://lojaebac.ebaconline.art.br/')
  })

  it('Deve adicionar 4 produtos e finalizar o pedido', () => {
    // Usa o comando customizado para adicionar produtos
    cy.adicionarProduto(0, 'Orange', 'M')
    cy.adicionarProduto(1, 'Black', 'L')
    cy.adicionarProduto(2, 'Blue', 'S')
    cy.adicionarProduto(3, 'Blue', 'XL')
    

    // Vai para o carrinho
    cy.get('.woocommerce-message > .button').click()
    cy.get('.cart_item').should('have.length', 4)
    cy.get('.checkout-button').click()

    // Preenche dados do cliente
    cy.get('#billing_first_name').type('Alison')
    cy.get('#billing_last_name').type('Gomes')
    cy.get('#billing_company').type('EBAC')
    cy.get('#select2-billing_country-container').click()
    cy.get('.select2-search__field').type('Brasil{enter}')
    cy.get('#billing_address_1').type('Rua dos Testes, 123')
    cy.get('#billing_city').type('São Paulo')
    cy.get('#select2-billing_state-container').click()
    cy.get('.select2-search__field').type('São Paulo{enter}')
    cy.get('#billing_postcode').type('01000-000')
    cy.get('#billing_phone').type('11999999999')
    cy.get('#billing_email').type('teste@ebac.com')

    cy.get('#terms').check()
    cy.get('#place_order').click()

    cy.get('.woocommerce-notice').should('contain', 'Obrigado. Seu pedido foi recebido.')
  })
})
