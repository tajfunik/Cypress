describe('Multi class', () => {
    
    beforeEach(() => {
        cy.visit('/dynamicid')
    });

    it('Test 1', () => {
        cy.get('button[class="btn btn-primary"]')
    });

});