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

    it.skip('Alias', () => {
        //Cypress alias
        cy.get('#updatingButton').as('blueButton');

        cy.get('@blueButton')
            .parent()
            .get('label');
    });

    it('Then', () => {
        cy.get('#updatingButton').then( (myButton) =>{
            // myButton je jQuery element, nemozme ho len tak retazit
            //musime pouzit metodu cy.wrap
            cy.wrap(myButton).parent().get('label')
             return myButton;
        })
    });

    it('Ziskat text', () => {
        // jQuery metoda
        cy.get('#updatingButton')
            .parent()
            .find('label')
            .then( (label) =>{
                const inputLabel = label.text();
                cy.log(inputLabel);
            });

        // Invoke prikaz
        cy.get('#updatingButton')
            .parent()
            .find('label')
            .invoke('text')
            .then( (labelText) => {
                cy.log(labelText)
            });
        
        cy.get('#updatingButton')
            .parent()
            .find('label')
            .invoke('text')
            .as('inputLabel')

        cy.get('@inputLabel')
            .then( (text) =>{
                cy.log(String(text))
            });
    });

    it('Atributy', () => {
        cy.get('#updatingButton')
            .invoke('attr', 'class')
            .then( (classValue) => {
                //cy.log(classValue)
            })
    });

    it('Input value', () => {
        cy.get('#newButtonName')
            .type('Martin')
            .invoke('prop', 'value')
            .then( (value) => {
                cy.log(value)
            })
    });

    it('Assertions', () => {
        cy.get('#updatingButton')
            .parent()
            .find('label')
            .should('have.text', 'Set New Button Name');


        cy.get('#updatingButton')
            .parent()
            .find('label')
            .should('contain', 'Set New But');

        cy.get('#updatingButton')
            .parent()
            .find('label')
            .invoke('text')
            .then( (labelText) =>{
                expect(labelText).to.equal('set New Button Name')
            });
    });
    
});