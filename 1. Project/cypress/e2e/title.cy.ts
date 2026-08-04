describe('Testujeme nadpis stranky', () =>{

    beforeEach('otvoenie stranky', () =>{
        cy.visit("/textinput");
    })

    it('Testujeme nadpis', () =>{
        cy.title().should('eq', 'Text Input') 
        cy.title().then( (title) =>{
            cy.log(title)
        })
        cy.title().then( (title) =>{
            expect(title).to.be.equal('Text Input');
            expect(title).to.contain('Input')
        })
    })
})