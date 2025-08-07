describe("My First Test", () => {
  it("Visits the Cypress Docs page", () => {
    cy.visit("/login");

    cy.get('input[data-cy="login_username-input"]').type(
      "rajan@noveltytechnology.com"
    );
    cy.get('input[data-cy="login_password-input"]').type("Rajan@123");
    cy.get('button[type="submit"]').click();
  });
});
