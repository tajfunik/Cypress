describe('precvicujeme', () => {

    beforeEach(() => {
        cy.visit("/textinput");
    });

    it.skip('Precvicovanie vyberu prvku/elementu', () => {
        cy.get('.container li').contains('Record setting text into')

        cy.get('.form-group').find('button')

        cy.get('form').find('.form-group').get('input')
    });

    it.skip('Hladanie parents element', () => {
        //hladanie o 1 rodica vyssie
        cy.get('#updatingButton').parent();
        cy.get('#updatingButton').parent().parent();

        //hladanie vo vsetkych rodicovskych prvkov
        //hladame rodica s class=container
        cy.get('#updatingButton').parents('.container');

        //hladanie vsetkych rodicov az do
        cy.get('#updatingButton').parentsUntil('.container')
    });

    it.skip('Chaining', () => {
        cy.get('form')
            .find('.form-group')
            .find('button')
            .click()
            .parent()
            .find('label')
            .should('have.text', "Set New Button Name");
    });

    it('Variable', () => {
        //Cypress alias
        cy.get('#updatingButton').as('blueButton');

        cy.get('@blueButton')
            .parent()
            .get('label');
    });
    
});