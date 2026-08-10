describe('Environmental variables', () => {
    
    it('Test 1', () => {
        cy.env(['firstVariable']).then( ({value}) =>{
                cy.log(value);
        });

        cy.env(['secondVariable']).then( ({value}) =>{
            cy.log(value)
        })

        // cy.env(['demoqa']).then(({ myUrl }) => {
        //     cy.visit(myUrl);
        // });

        cy.env(['herokuapp']).then(({ myUrl }) => {
            cy.visit(myUrl);
        });

    });
});