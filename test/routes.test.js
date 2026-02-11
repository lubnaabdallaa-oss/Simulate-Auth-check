// test/routes.test.js
const request = require("supertest");  
const express = require("express");     
const routes = require("../routes");    

// Create a test app instance
const app = express();
app.use(express.json());                // Middleware to parse JSON bodies
app.use("/api", routes);               

// Test suite for role-based authorization
describe("Protected Routes with authorizeRoles middleware", () => {
  
  // Test case 1: No role header provided
  it("should return 401 if no role header is provided", async () => {
    // No .set("role", ...) here → simulates missing role
    const response = await request(app).get("/api/sales");
    expect(response.status).toBe(401);  // Expect Unauthorized
    expect(response.body).toEqual({ message: "Unauthorized" });
  });

  // Test case 2: Role is "Sale Agent" (note typo vs "Sales Agent")
  it("should return 403 if role is Sale Agent", async () => {
    // Send a role header that is not allowed
    const response = await request(app)
      .get("/api/sales")
      .set("role", "Sale Agent");       
    expect(response.status).toBe(403);  
    expect(response.body).toEqual({ message: "Forbidden" });
  });

  // Test case 3: Role is "Procurement Officer"
  it("should allow access if role is Procurement Officer", async () => {
    // Send a valid role header
    const response = await request(app)
      .get("/api/sales")
      .set("role", "Procurement Officer");
    expect(response.status).toBe(200);  
    expect(response.body).toEqual({ message: "Sales data accessible to Procurement Officer" });
  });

  // Test case 4: Role is "Manager" for /api/reports
  it("should allow access if role is Manager for /api/reports", async () => {
    
    const response = await request(app)
      .get("/api/reports")
      .set("role", "Manager");
    expect(response.status).toBe(200);  
    expect(response.body).toEqual({ message: "Reports accessible to Sales Agent or Manager" });
  });
});