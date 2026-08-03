describe('Testovci scenar pre Mocha', () => {
    
    // before( () => {
    //     cy.log('Log pred vykonanim testov')
    // });

    // beforeEach( () => {
    //     cy.log('Pred kazdym testom si dame check')
    // })

    it('Test 1', () => {
        cy.log('Vykoname prvy test')
    });
    it.skip('Test 2', () => {
        cy.log("Ja som test 2")
    });
    it('Test 3', () => {
        cy.log("Ja som test 3")
    });

    // after( () => {
    //     cy.log('Ukoncenie nasich testov')
    // })
})