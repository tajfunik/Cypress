describe('Button testing', () =>{

    beforeEach('Navstiv tuto stranku:', () =>{
        cy.visit('/textinput')
    });

    it('Input button testing', () =>{
        //zachytime input
        cy.get('input.form-control').type('Martin')
        //zachytime button
        cy.get('button#updatingButton')
            .click()
            .should('have.text', 'Martin')

        cy.get('button#updatingButton')
            .click()
            .then( (button)=>{
                expect(button).to.have.text('Martin');
                
            })
    })
})