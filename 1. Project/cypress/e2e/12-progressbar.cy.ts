describe('Progress bar', () => {
    
    it.skip('Progress bar', () => {
        cy.visit('/progressbar')
        cy.get('button#startButton')
            .click();
        cy.get('div#progressBar', {timeout: 10000})
            .should('have.text', '100%');
    });

    it('Click', () => {
        cy.visit('/click');
        cy.get('button#badButton')
            .click();
        cy.wait(10000);
        cy.get('button#badButton')
            .should('have.class', 'btn-success');
    });

    it('Click 2', () => {
        cy.visit('/click');
        cy.get('button#badButton')
            .click()
            .should('have.css', 'background-color', 'rgb(40, 167, 69)');

    });

});