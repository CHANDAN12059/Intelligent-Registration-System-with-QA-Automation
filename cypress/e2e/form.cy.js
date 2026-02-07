describe("User Registration Form Automation", () => {

    beforeEach(() => {
      cy.visit("http://localhost:5173");
    });
  
    it("Flow A - Negative Scenario (Missing Last Name)", () => {
      cy.get("#firstName").type("Chandan");
      // Last Name intentionally skipped
  
      cy.get("#email").type("test@gmail.com");
      cy.get("#phone").type("11234567890");
  
      cy.get('input[name="gender"]').first().check();
      cy.get("#address").type("Test Address");
  
      cy.get("#country").select("USA");
      cy.get("#state").select("Texas");
      cy.get("#city").select("Houston");
  
      cy.get("#password").type("Weak12");
      cy.get("#confirmPassword").type("Weak12");
  
      cy.get("#terms").check();
  
      cy.get("button[type='submit']").should("be.disabled");
  
      cy.screenshot("error-state");
    });
  
    it("Flow B - Positive Scenario", () => {
      cy.get("#firstName").type("Chandan");
      cy.get("#lastName").type("Sharma");
  
      cy.get("#email").type("valid@gmail.com");
      cy.get("#phone").type("11234567890");
  
      cy.get('input[name="gender"]').first().check();
      cy.get("#address").type("Full Address");
  
      cy.get("#country").select("USA");
      cy.get("#state").select("Texas");
      cy.get("#city").select("Houston");
  
      cy.get("#password").type("Strong@123");
      cy.get("#confirmPassword").type("Strong@123");
  
      cy.get("#terms").check();
  
      cy.get("button[type='submit']").should("not.be.disabled").click();
  
      cy.contains("Form submitted successfully");
  
      cy.screenshot("success-state");
    });
  
    it("Flow C - Form Logic Validation", () => {
      cy.get("#country").select("USA");
      cy.get("#state").select("Texas");
      cy.get("#city").should("contain", "Houston");
  
      cy.get("#password").type("weak");
      cy.contains("Weak");
  
      cy.get("#confirmPassword").type("wrong");
      cy.contains("Passwords must match");
  
      cy.get("button[type='submit']").should("be.disabled");
    });
  
  });
  