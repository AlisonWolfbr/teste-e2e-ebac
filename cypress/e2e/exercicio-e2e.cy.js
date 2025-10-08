/// <reference types="cypress" />

context('Exercicio - Testes End-to-end - Fluxo de pedido', () => {

  beforeEach(() => {
    cy.visit('http://lojaebac.ebaconline.art.br/') // Ajuste para a URL real da loja
  })

  it.only('Deve fazer um pedido de 4 produtos com sucesso', () => {
    // Seleciona e adiciona o primeiro produto
    cy.get('[class="product-block grid"]')
      .first()
      .click()
    cy.get('.button-variable-item-Orange').click()
    cy.get('.button-variable-item-Orange').click()
    cy.get('.button-variable-item-M').click()
    cy.get('.single_add_to_cart_button').click()
    cy.get('.woocommerce-message').should('contain', 'foi adicionado no seu carrinho')

    cy.get('#primary-menu > .menu-item-629 > a').click() // Volta para loja

    // Segundo produto
    cy.get('[class="product-block grid"]').eq(1).click()
    cy.get('.button-variable-item-Black').click()
    cy.get('.button-variable-item-Black').click()//Tive que colocar novamente pois não estava acessando em uma unica vez.
    cy.get('.button-variable-item-L').click()
    cy.get('.single_add_to_cart_button').click()
    cy.get('.woocommerce-message').should('contain', 'foi adicionado no seu carrinho')
    cy.get('#primary-menu > .menu-item-629 > a').click()

    // Volta para a página da loja
cy.get('#primary-menu > .menu-item-629 > a').click()

// Aguarda o carregamento da grade de produtos
cy.get('[class="product-block grid"]', { timeout: 10000 })
  .should('have.length.greaterThan', 1)



    // Terceiro produto
    cy.get('[class="product-block grid"]').eq(1).click()
    cy.get('[class="product-block grid"]').eq(1).click()//Tive que colocar novamente pois não estava acessando em uma unica vez.
    cy.get('.button-variable-item-Blue').click()
    cy.get('.button-variable-item-Blue').click()//Tive que colocar novamente pois não estava acessando em uma unica vez.
    cy.get('.button-variable-item-S').click()
    cy.get('.single_add_to_cart_button').click()
    cy.get('.woocommerce-message').should('contain', 'foi adicionado no seu carrinho')
    cy.get('#primary-menu > .menu-item-629 > a').click()

    // Quarto produto
    cy.get('[class="product-block grid"]').eq(3).click()
    cy.get('.button-variable-item-Blue').click()
    cy.get('.button-variable-item-Blue').click() //Tive que colocar novamente pois não estava acessando em uma unica vez.
    cy.get('.button-variable-item-XL').click()
    cy.get('.single_add_to_cart_button').click()
    cy.get('.woocommerce-message').should('contain', 'foi adicionado no seu carrinho')

    // Vai para o carrinho
    cy.get('.woocommerce-message > .button').click()

    // Valida se há 4 produtos no carrinho
    cy.get('.cart_item').should('have.length', 4)

    // Vai para o checkout
    cy.get('.checkout-button').click()

    // 💬 Preenche os dados do cliente
    cy.get('#billing_first_name').type('Alison')
    cy.get('#billing_last_name').type('Gomes')
    cy.get('#billing_company').type('EBAC')

    // campo Select2 (País)
    cy.get('#select2-billing_country-container').click()
    cy.get('.select2-search__field').type('Brasil{enter}')

    cy.get('#billing_address_1').type('Rua dos Testes, 123')
    cy.get('#billing_city').type('São Paulo')

    // campo Select2 (Estado)
    cy.get('#select2-billing_state-container').click()
    cy.get('.select2-search__field').type('São Paulo{enter}')

    cy.get('#billing_postcode').type('01000-000')
    cy.get('#billing_phone').type('11999999999')
    cy.get('#billing_email').type('teste@ebac.com')


    // Finaliza a compra
    cy.get('#terms').check()
    cy.get('#place_order').click()

    // Validação final
    cy.get('.woocommerce-notice').should('contain', 'Obrigado. Seu pedido foi recebido.')
  })
})


  /// <reference types="cypress" />

context('Exercicio - Testes End-to-end - Fluxo de pedido', () => {

  beforeEach(() => {
    cy.visit('http://lojaebac.ebaconline.art.br/')
  })

  it('Deve fazer um pedido na loja Ebac Shop de ponta a ponta', () => {
    
    cy.get('[class="product-block grid"]').first().click()
    cy.get('.button-variable-item-Red').click()
    cy.get('.button-variable-item-Red').click()
    cy.get('.button-variable-item-M').click()
    cy.get('.single_add_to_cart_button').click()
    cy.get('.woocommerce-message').should('contain', 'foi adicionado no seu carrinho')

    cy.get('.woocommerce-message > .button').click()
    cy.get('.checkout-button').click()
    cy.get('#billing_first_name').type('Alison')
    cy.get('#billing_last_name').type('Gomes')
    cy.get('#billing_address_1').type('Rua dos Testes, 123')
cy.get('#billing_city').type('São Paulo')

// Seletor invisível (forçar):
cy.get('#billing_state').select('São Paulo', { force: true })

// ou, se não funcionar, use este:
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



