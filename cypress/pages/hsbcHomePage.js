class HSBCHomePage {
  // Locators (XPath)
  getLogo() {
    return cy.xpath("//img[@alt='HSBC logo']");
  }

  getLoginButton() {
    return cy.xpath("//a[contains(text(),'Log On')]");
  }

  // Actions
  validateLogoVisible() {
    this.getLogo().should("be.visible");
  }

  validateHomePageTitle(expectedTitle) {
    cy.title().should("eq", expectedTitle);
  }

  clickLoginButton() {
    this.getLoginButton().click({ force: true });
  }
}

export default new HSBCHomePage();
