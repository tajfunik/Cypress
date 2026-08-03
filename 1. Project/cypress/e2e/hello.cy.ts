describe('Testovaci scenar 1', () => {
  it("Vykonaj prvy test", () => {
    cy.log('Toto je prvy test')
  }),
  it("Toto je moj druhy test", () =>{
    cy.log('Ja som test number 2')
  }),
  it("Ja som posledny test", () => {
    cy.log('Toto je posledny test')
  })
})