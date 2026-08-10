describe('Dynamic table', () => {
    
    beforeEach(() => {
        cy.visit("/dynamictable")
    });

    it('Find CPU at Chrome', () => {
        cy.get('div[role="row"]')
            .contains('Chrome')
            .parents('div[role="row"]')
            .within( () =>{
                cy.get('span')
                    .then( (cells) =>{
                        const chromeValues:string[] = [];

                        for(let i =1; i<= 4; i++){
                            chromeValues.push(cells.eq(i).text())
                        }

                        cy.log('Values', chromeValues)

                        chromeValues.forEach( (value) => {
                            if(value.includes('%')){
                                cy.log(`CPU stage ${value}`);

                                //Obalime aby sme mohli pracovat mimo
                                cy.wrap(value).as('CPUvalue');
                            }
                        })
                    }
                )
            }
        )


        //Pracujeme s hodnotu "obalenej" vo vnutri funkcie"
        cy.get("$CPUvalue")
        .then( (value) =>{
            cy.get('p.bg-warning').should('contain', value);
        });

    });
});