describe("Profile - Intercept and mock user name", () => {

  beforeEach(() => {
    cy.request({
      method: "POST",
      url: "/api/auth/signin",
      body: {
        email: Cypress.env("userEmail"),
        password: Cypress.env("userPassword"),
        remember: false,
      },
    });
  });

  it("should display 'Polar Bear' as username on Profile page via intercept", () => {
    // intercept завжди до visit()
    cy.intercept("GET", "/api/users/profile", (req) => {
      req.reply((res) => {
        res.body.data.name = "Polar Bear";
        res.body.data.lastName = "";
      });
    }).as("getProfile");

    cy.visit("/panel/profile", {
      auth: {
        username: "guest",
        password: "welcome2qauto",
      },
    });

    cy.wait("@getProfile");
    cy.get(".profile_name").should("contain.text", "Polar Bear");
  });

  it("should intercept profile and verify mock data in response", () => {
    // intercept завжди до visit()
    cy.intercept("GET", "/api/users/profile", (req) => {
      req.reply((res) => {
        res.body.data.name = "Polar Bear";
        res.body.data.lastName = "";
      });
    }).as("profileMock");

    cy.visit("/panel/profile", {
      auth: {
        username: "guest",
        password: "welcome2qauto",
      },
    });

    cy.wait("@profileMock").then((interception) => {
      expect(interception.response.body.data.name).to.eq("Polar Bear");
    });

    cy.get(".profile_name").should("contain.text", "Polar Bear");
  });
});