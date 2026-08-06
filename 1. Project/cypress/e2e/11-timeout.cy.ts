
//Nastavime timeout 16 sekund pre vsetky cy.visit, cy.get, cy.contains, cy.find, cy.request
Cypress.config("defaultCommandTimeout", 16000)

describe('Testovanie timeout', () => {

    it.skip('Timeout', () => {
        //Cypress caka 60 sekund
        cy.visit('/loaddelay');
        //nastavujme Timeout 7 sekund
        cy.visit('/loaddelay', {timeout: 7000});
        
    });

    it('Button after timeout', () => {
         cy.visit('/clientdelay');
         cy.get('button#ajaxButton')
            .click()
         cy.get('package.bg-success')
            .should('have.text', 'Data calculated on the client side')   

    });
    
});