describe('', () => {

    beforeEach(() => {
        cy.env(['globalsqa']).then(({ globalsqa }) => {
            cy.visit(globalsqa);
        });
    });
    
    it('', () => {
        cy.log('Test');
    });

    it('Viewport', () => {
        //cy.viewport('iphone-8');
        cy.viewport(400, 500)
    });
});