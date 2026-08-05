import "cypress-xpath"
describe('Button selection', () => {

    beforeEach(() => {
        cy.visit('/classattr')
    });

    it.skip('Select prev atribute', () => {
        cy.xpath('//pre[@class=" language-html"]').should('contain.text', 'btn-test')
    });

    it.skip('Find button', () => {
        cy.xpath("//button[contains(concat(' ', normalize-space(@class), ' '), ' btn-primary ')]")
            .should('have.css','background-color','rgb(0, 123, 255)')
    });

    it('Button 2', () => {
        cy.get('button.btn-primary')
            .should('have.css', 'background-color', 'rgb(0, 123, 255)')
    });
    
});