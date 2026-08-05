describe('Scenar', () => {
    beforeEach( ()=>{
        cy.visit('textinput')
    })
    
    it('test 1', () => {
        //cy.get - vyber podla CSS selektoru
        //cy.contains - vyber podal textu 

        cy.get('.container h3');
        cy.contains('h3', 'Text Input')
        cy.get('.container h3').contains('Text Input')
    });

    it.skip('Test 2 - dynamicke ID', () => {
        //cy.visit("dynamicid")
        //cy.contains('button', 'Button with Dynamic')
    });

    it('Test 3 - find', () => {
        cy.get('container')
            .find('h3');
        cy.get('container').find('h3').contains('Dynamic ID');
        cy.get('container').find('h3').should("have text", "Dynamic ID");
    });
});