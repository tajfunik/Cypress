
//Assertion
//Overenie alebo kontrola stavu ci sa nieco splnilo alebo nie
describe('Test pre assertion', () =>{

    beforeEach('Navstivme tuto stranku', ()=>{
        cy.visit('/textinput')
    })


    //Implicitne 
    //Pouziva "should", "and" a dalsie
    //should mozme pouzit iba na Cypress chainable objekt (nie na jQuery objekt)
    //Spusta sa cely cas pocas nejakeho intervalu (bud je true a sa ukonci alebo sa spusta az kym dany interval neskonci)
    it.skip('Test 1', () =>{
        cy.get('button#updatingButton')
            .should('be.visible')
            .and('contain.text', "Button That Should")
            .and('have.text', "Button That Should Change it's Name Based on Input Value")
    })


    //Explicitne 
    //Pouziva "expect" a "then"
    //Spusti sa iba raz a vyhodnoti sa true/false
    it.skip('Test 2', () =>{
        cy.get('button#updatingButton')
          .then( (btn) =>{
            //btn - jQuery objekt
            expect(btn).to.have.text("Button That Should Change it's Name Based on Input Value");
            expect(btn).to.be.visible;
            expect(btn).to.contain.text("Button That Should")
          })
    })


    it('Testujeme assertion', () => {
        cy.url()
            .then( (webUrl) =>{
                cy.log(webUrl);
                expect(webUrl).to.contain.text("Button")
            })
    })
})