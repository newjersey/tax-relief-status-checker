import { fillField, fillFields } from "./utils";

beforeEach(() => {
  cy.on("window:before:load", (win) => {
    win.gtag = cy.stub().as("gtag");
  });
  cy.visit("/");
});

it("should allow the user to visit the webpage", () => {
  cy.contains("h1", "Track your 2025 property tax relief application and payment status");
});

it("should NOT have a logout button", () => {
  cy.contains("a", "Log out").should("not.exist");
});

it("should display an error message when the user tries to submit empty fields", () => {
  cy.get(`button[type="submit"]`).click();
  cy.get(`span[id="ssnErrorMessage"]`).should("be.visible");
  cy.get(`span[id="ssnErrorMessage"]`).should("contain.text", "SSN or ITIN is required");
  cy.get(`span[id="zipCodeErrorMessage"]`).should("be.visible");
  cy.get(`span[id="zipCodeErrorMessage"]`).should("contain.text", "ZIP code is required");
});

it("displays SSN error messages properly", () => {
  cy.get(`button[type="submit"]`).click();
  cy.get(`#ssnErrorMessage`).should("be.visible");
  cy.get(`#ssnErrorMessage`).should("contain.text", "SSN or ITIN is required");

  fillField("ssn", "1");
  cy.contains("button", `Check Status`).click();
  cy.get(`#ssnErrorMessage`).should("be.visible");
  cy.get(`#ssnErrorMessage`).should(
    "contain.text",
    "SSN or ITIN number entered must have nine digits",
  );

  fillField("ssn", "23456789");
  cy.get("#ssnErrorMessage").should("not.exist");
});

it("displays Zip Code error messages properly", () => {
  cy.get(`button[type="submit"]`).click();
  cy.get(`#zipCodeErrorMessage`).should("be.visible");
  cy.get(`#zipCodeErrorMessage`).should("contain.text", "ZIP code is required");

  fillField("zipCode", "1");
  cy.contains("button", `Check Status`).click();
  cy.get(`#zipCodeErrorMessage`).should("be.visible");
  cy.get(`#zipCodeErrorMessage`).should("contain.text", "ZIP code must have five digits");

  fillField("zipCode", "2345");
  cy.get("#zipCodeErrorMessage").should("not.exist");
});

it("should expand/collapse the accordion FAQ when clicked", () => {
  cy.get('button[class*="usa-accordion__button"]').each(($button) => {
    const faqId = $button.attr("aria-controls");
    cy.get(`[data-testid="accordionButton_${faqId}"]`).click();
    cy.get(`div[id="${faqId}"]`).should("be.visible");
    cy.get(`[data-testid="accordionButton_${faqId}"]`).should("have.attr", "aria-expanded", "true");
    cy.get("@gtag").should(
      "have.been.calledWith",
      "event",
      `${faqId}_opened`,
      Cypress.sinon.match.any,
    );

    cy.get(`[data-testid="accordionButton_${faqId}"]`).click();
    cy.get(`div[id="${faqId}"]`).should("not.be.visible");
  });
});

it("should display an error message when api returns a 500 error", () => {
  fillFields();
  cy.intercept("POST", "/api/status", {
    statusCode: 500,
    body: { error: "Status API is not configured." },
  });
  cy.contains("button", `Check Status`).click();
  cy.contains(
    "p",
    "We are having an issue checking on your application status. Please try again later.",
  ).should("be.visible");
  cy.get("@gtag").should("have.been.calledWith", "event", "api_error", Cypress.sinon.match.any);
  cy.window().its("scrollY").should("equal", 0); // should scroll to top so error is visible
});

it("should display an error message when api returns a 400 error", () => {
  fillFields();
  cy.intercept("POST", "/api/status", {
    statusCode: 400,
    body: { error: "Invalid request body." },
  });
  cy.contains("button", `Check Status`).click();
  cy.contains(
    "p",
    "We are having an issue checking on your application status. Please try again later.",
  ).should("be.visible");
  cy.get("@gtag").should("have.been.calledWith", "event", "api_error", Cypress.sinon.match.any);
  cy.window().its("scrollY").should("equal", 0); // should scroll to top so error is visible
});

it("should display api alert if records is empty in a 200 response", () => {
  fillFields();
  cy.intercept("POST", "/api/status", {
    statusCode: 200,
    fixture: "empty_records.json",
  });
  cy.intercept("POST", "/api/missed-mailer", {
    statusCode: 200,
    fixture: "missed_mailer_no_records.json",
  });

  cy.contains("button", `Check Status`).click();
  cy.contains("h2", "No application found for 2025").should("be.visible");
  cy.get("@gtag").should(
    "have.been.calledWith",
    "event",
    "api_200_record_not_found",
    Cypress.sinon.match.any,
  );
  cy.window().its("scrollY").should("equal", 0); // should scroll to top so error is visible
});
