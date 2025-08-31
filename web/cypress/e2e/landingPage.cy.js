describe('fundix.pro Landing Page Tests', () => {
  beforeEach(() => {
    cy.viewport(1280, 720); 
    cy.visit('https://fundix.pro');
  });

  it('should load the page without errors', () => {
    cy.get('body').should('be.visible');
    cy.contains('Join our free internship and access trading capital').should('exist');
  });

  it('"Get it on google" button is visible and clickable', () => {
        cy.get('a').filter((i, el) =>
          Cypress.$(el).find('img[alt="Google play"]').length
        )
          .should('be.visible')
          .should('have.attr', 'href')
          .and('include', 'play.google.com/store/apps/details?id=com.amega.fundix');
  });

  it('should display the main navigation links and they should be clickable', () => {
    // Update the selectors/text as per actual navbar content
    cy.contains('Home').should('be.visible').click();
    cy.url().should('eq', 'https://fundix.pro/');

    cy.contains('a', /FAQ/i)
      .should('have.attr', 'href')
      .and('include', '#faq')

    cy.contains('a', /How it works/i)
      .should('have.attr', 'href')
      .and('include', '#works')

     cy.contains('a', /Why us/i)
      .should('have.attr', 'href')
      .and('include', '#why')
  });

  it('Verify footer text content', () => {
    // Update this with the actual text inside your footer
    cy.get('footer').should('be.visible').within(() => {
      cy.contains('Fundix is a brand owned and operated by Amega Capital Ltd.').should('exist');
      cy.contains('Amega Capital Ltd is a company incorporated under the registered number 2023-00075 and registered at the Sotheby Building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia.').should('exist');
      cy.contains('Our services are unavailable to American residents and/or citizens, North Korean, Russian, Saint Lucia and Iranian residents. The information on our website is not directed at residents in any country or jurisdiction where the distribution or use of such information would be contrary to local legislation and/or regulations.').should('exist');
    });
  });
});
