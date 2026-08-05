import "cypress-xpath"
describe('Scenar XPath', () => {

    beforeEach(() => {
        cy.visit('/dynamicid');
    });
    
    it('Test 1', () => {
        cy.log('test')

        cy.xpath('//h3');
        cy.xpath('//h3').should('have.text', 'Dynamic ID');
        cy.xpath('//*');
        cy.xpath('//*[text()="Scenario"]')
    });


});