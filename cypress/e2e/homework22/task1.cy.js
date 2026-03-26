describe("API Tests - Cars (Garage)", () => {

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

  // 1. GET /api/cars/brands
  it("GET car brands - should return 200 and list of brands", () => {
    cy.request("GET", "/api/cars/brands").then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.status).to.eq("ok");
      expect(response.body.data).to.be.an("array").and.have.length.greaterThan(0);
      expect(response.body.data[0]).to.have.property("id");
      expect(response.body.data[0]).to.have.property("title");
    });
  });

  // 2. GET /api/cars/brands/:id
  it("GET car brand by id - should return brand with id=1", () => {
    cy.request("GET", "/api/cars/brands/1").then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.status).to.eq("ok");
      expect(response.body.data).to.have.property("id", 1);
      expect(response.body.data).to.have.property("title");
    });
  });

  // 3. POST /api/cars
  it("POST car - should create a new car and return 201", () => {
    cy.request({
      method: "POST",
      url: "/api/cars",
      body: { carBrandId: 1, carModelId: 1, mileage: 10000 },
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body.status).to.eq("ok");
      expect(response.body.data).to.have.property("id");
      expect(response.body.data.carBrandId).to.eq(1);
      expect(response.body.data.carModelId).to.eq(1);
      expect(response.body.data.mileage).to.eq(10000);
      // cleanup
      cy.request({ method: "DELETE", url: `/api/cars/${response.body.data.id}` });
    });
  });

  // 4. GET /api/cars
  it("GET all cars - should return 200 and array of cars", () => {
    cy.request("GET", "/api/cars").then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.status).to.eq("ok");
      expect(response.body.data).to.be.an("array");
    });
  });

  // 5. GET /api/cars/:id
  it("GET car by id - should return the created car", () => {
    cy.request({
      method: "POST",
      url: "/api/cars",
      body: { carBrandId: 1, carModelId: 1, mileage: 5000 },
    }).then((res) => {
      const id = res.body.data.id;
      cy.request("GET", `/api/cars/${id}`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.status).to.eq("ok");
        expect(response.body.data.id).to.eq(id);
        cy.request({ method: "DELETE", url: `/api/cars/${id}` });
      });
    });
  });

  // 6. PUT /api/cars/:id
  it("PUT car - should update car mileage", () => {
    cy.request({
      method: "POST",
      url: "/api/cars",
      body: { carBrandId: 1, carModelId: 1, mileage: 10000 },
    }).then((res) => {
      const id = res.body.data.id;
      cy.request({
        method: "PUT",
        url: `/api/cars/${id}`,
        body: { carBrandId: 1, carModelId: 1, mileage: 20000 },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.status).to.eq("ok");
        expect(response.body.data.mileage).to.eq(20000);
        cy.request({ method: "DELETE", url: `/api/cars/${id}` });
      });
    });
  });

  // 7. DELETE /api/cars/:id
  it("DELETE car - should delete the created car", () => {
    cy.request({
      method: "POST",
      url: "/api/cars",
      body: { carBrandId: 1, carModelId: 1, mileage: 1000 },
    }).then((res) => {
      const id = res.body.data.id;
      cy.request({
        method: "DELETE",
        url: `/api/cars/${id}`,
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.status).to.eq("ok");
      });
    });
  });
});