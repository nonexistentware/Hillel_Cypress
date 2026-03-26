describe("Garage - UI Tests with API Post-Condition", () => {
  let carId;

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

    
    cy.request({
      method: "POST",
      url: "/api/cars",
      body: {
        carBrandId: 1,
        carModelId: 1,
        mileage: 5000,
      },
    }).then((response) => {
      carId = response.body.data.id;
    });

    cy.visit("/panel/garage", {
      auth: {
        username: "guest",
        password: "welcome2qauto",
      },
    });
  });

  
  afterEach(() => {
    if (carId) {
      cy.request({
        method: "DELETE",
        url: `/api/cars/${carId}`,
      }).then((response) => {
        expect(response.status).to.eq(200);
        carId = null;
      });
    }
  });

  it("should display garage page with added car", () => {
    cy.url().should("include", "/panel/garage");
    cy.get(".car_name").should("be.visible");
  });

  it("should show car in the garage list", () => {
    cy.request("GET", "/api/cars").then((response) => {
      expect(response.status).to.eq(200);
      const cars = response.body.data;
      const found = cars.find((c) => c.id === carId);
      expect(found).to.exist;
    });
  });

  it("should allow to open 'Add car' modal", () => {
    cy.contains("button", "Add car").should("be.visible").click();
    cy.get(".modal-content").should("be.visible");
    cy.contains(".modal-title", "Add a car").should("be.visible");
    cy.get("button.close").click();
  });

  it("should verify car details via API after UI load", () => {
    cy.request("GET", `/api/cars/${carId}`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.data.carBrandId).to.eq(1);
      expect(response.body.data.carModelId).to.eq(1);
      expect(response.body.data.mileage).to.eq(5000);
    });
  });
});
