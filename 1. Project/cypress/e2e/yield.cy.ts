//yield

describe( "Testovacie scenare pre yield",() =>{

    beforeEach('Navstiv tuto stranku', () =>{
        cy.visit("/textinput");
    })

    it.skip('Scenar cislo 1', () =>{
        cy.url()
          .then( (urlData) =>{
            cy.log(`URL je: ${urlData}`)
          })  
          .title().should('eq', 'Text input')
    })

    it('Scenar cislo 2', () =>{
        cy.get("button#updatingButton")
          .then( (btn) =>{
            cy.log(btn.text())
          })
    })
})