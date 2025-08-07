describe("test missing claim information task", () => {
  it("should create missing claim information task", () => {
    const sftpConfig = {
      host: "<<host>>",
      port: 22,
      username: "<<username>>",
      password: "<<password>>",
    };

    const remotePath = "/dev/ardb/3226081-IB-information.xlsx";
    const localPath =
      "cypress/fixtures/missing-ib-info/3226081-IB-information.xlsx";

    cy.task("uploadToSftp", { localPath, remotePath, sftpConfig });

    cy.clearAllCookies();

    cy.wait(20000);
    cy.visit("/login");

    cy.get('input[data-cy="login_username-input"]').type(
      "rajan@noveltytechnology.com"
    );
    cy.get('input[data-cy="login_password-input"]').type("Rajan@123");
    cy.get('button[type="submit"]').click();

    cy.wait(2000);

    cy.get('div[data-cy="Missing claim information-queue-count"] span').should(
      "have.text",
      "1"
    );

    cy.get('button[data-cy="Missing claim information-3226081"]').should(
      "exist"
    );

    cy.get('button[data-cy="Missing claim information-3226081"]').click();

    cy.wait(2000);

    cy.get('button[data-cy="account_popover"]').click({ force: true });
    cy.get('li[data-cy="item_Log Out"]').click();
  });

  it("should auto resolved missing claim information task", () => {
    const sftpConfig = {
      host: "<<host>>",
      port: 22,
      username: "<<username>>",
      password: "<<password>>",
    };

    const remotePath = "/dev/ardb/3226081-IBD-information.xlsx";
    const localPath =
      "cypress/fixtures/missing-ib-info/3226081-IBD-information.xlsx";

    cy.task("uploadToSftp", { localPath, remotePath, sftpConfig });

    cy.clearAllCookies();

    cy.wait(20000);
    cy.visit("/login");

    cy.get('input[data-cy="login_username-input"]').type(
      "rajan@noveltytechnology.com"
    );
    cy.get('input[data-cy="login_password-input"]').type("Rajan@123");
    cy.get('button[type="submit"]').click();

    cy.wait(2000);

    cy.get('div[data-cy="Missing claim information-queue-count"] span').should(
      "have.text",
      "0"
    );

    cy.get('button[data-cy="Missing claim information-3226081"]').should(
      "not.exist"
    );

    cy.get('button[data-cy="account_popover"]').click({ force: true });
    cy.get('li[data-cy="item_Log Out"]').click();
  });

  it("should reopen 3226081 UT task after, edi 277 is drop", () => {
    const sftpConfig = {
      host: "<<host>>",
      port: 22,
      username: "<<username>>",
      password: "<<password>>",
    };

    const remotePath = "/dev/edi_835/277-x228.edi";
    const localPath = "cypress/fixtures/missing-ib-info/277-x228.edi";

    cy.task("uploadToSftp", { localPath, remotePath, sftpConfig });

    cy.clearAllCookies();

    cy.wait(20000);
    cy.visit("/login");

    cy.get('input[data-cy="login_username-input"]').type(
      "rajan@noveltytechnology.com"
    );
    cy.get('input[data-cy="login_password-input"]').type("Rajan@123");
    cy.get('button[type="submit"]').click();

    cy.wait(2000);

    cy.get('div[data-cy="EOB-queue-count"] span').should("have.text", "1");

    cy.get('button[data-cy="EOB-3226081"]').should("exist");

    cy.get('button[data-cy="EOB-3226081"]').click();

    cy.wait(2000);

    cy.get('button[data-cy="account_popover"]').click({ force: true });
    cy.get('li[data-cy="item_Log Out"]').click();
  });

  it("should auto resolve edi 277 task, and reopen 3226081 UT task after, payment is drop", () => {
    const sftpConfig = {
      host: "<<host>>",
      port: 22,
      username: "<<username>>",
      password: "<<password>>",
    };

    const remotePath = "/dev/edi_835/3226081-824276000291599-835.edi";
    const localPath =
      "cypress/fixtures/missing-ib-info/3226081-824276000291599-835.edi";

    cy.task("uploadToSftp", { localPath, remotePath, sftpConfig });

    cy.clearAllCookies();

    cy.wait(20000);
    cy.visit("/login");

    cy.get('input[data-cy="login_username-input"]').type(
      "rajan@noveltytechnology.com"
    );
    cy.get('input[data-cy="login_password-input"]').type("Rajan@123");
    cy.get('button[type="submit"]').click();

    cy.wait(2000);

    cy.get('div[data-cy="EOB-queue-count"] span').should("have.text", "0");

    cy.get('button[data-cy="Missing claim information-3226081"]').should(
      "not.exist"
    );

    cy.get('div[data-cy="Commerical-queue-count"] span').should(
      "have.text",
      "1"
    );

    cy.get('button[data-cy="Commerical-3226081"]').should("exist");

    cy.get('button[data-cy="Commerical-3226081"]').click();

    cy.wait(2000);

    cy.get('button[data-cy="account_popover"]').click({ force: true });
    cy.get('li[data-cy="item_Log Out"]').click();
  });
});
