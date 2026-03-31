// jest.setup.js
const allure = require('jest-allure2-reporter').allure;

// This runs after every single test ('it' or 'test' block)
afterEach(async () => {
  // Access the current test's status if needed
  // If you only want to attach on failure, you can check the state here
  const testStatus = expect.getState().currentTestName;
  
  // Note: To automatically attach Supertest responses, 
  // you'll need to pass the response to a global variable or helper.
});