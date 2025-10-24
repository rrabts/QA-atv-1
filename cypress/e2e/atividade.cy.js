describe('template spec', () => {
  it('Validação e compra', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').click();
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').click();
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    //Etapa para validação de credenciais
    cy.get('[data-test="title"]').should('contain' , "Products");
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="remove-sauce-labs-backpack"]').should('contain' , "Remove")
    //Adicione o item ao carrinho e verifica de houve mudança na interface da página
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="title"]').should('contain' , "Your Cart" );
    //Verifica se ao clicar no icone do carrinho a página é direcionada para o local correto
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="title"]').should('contain' , "Your Information");
    //Verifica se ao clicar em checkout a página é direcionada para o local correto
    cy.get('[data-test="firstName"]').click();
    cy.get('[data-test="firstName"]').type('Roberto');
    cy.get('[data-test="lastName"]').click();
    cy.get('[data-test="lastName"]').type('Ramires');
    cy.get('[data-test="postalCode"]').click();
    cy.get('[data-test="postalCode"]').type('28015076');
    //Digita os dados de checkout requeridos
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="title"]').should('contain' , "Overview");
    //Direciona para pagina de compra e verifica
    cy.get('[data-test="finish"]').click();
    cy.get('[data-test="complete-header"]').should('contain' , "Thank you for your order!") 
    //Finaliza a compra e verifica a frase de confirmação
  })
})