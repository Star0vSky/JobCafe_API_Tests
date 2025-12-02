# JOBCAFE_API_TESTS

This project demonstrates **Cypress as an API testing tool**, including custom commands, fixtures, positive validations, dynamic data cleanup, and a structure similar to a real API test suite.

## Project Structure

```text
JOBCAFE_API_TESTS
 cypress/
 ├─ e2e/
 │   ├─ job_cafe_api_get_search.cy.js     # GET tests
 │   └─ job_cafe_api_post_delete.cy.js    # POST + DELETE tests
 │
 ├─ fixtures/
 │   ├─ example.json
 │   └─ params.json                        # test data for POST
 │
 └─ support/
     ├─ commands.js                        # custom Cypress commands
     └─ e2e.js                             # command initialization

 cypress.config.js
```

## 1. GET /jobs

**File**: job_cafe_api_get_search.cy.js

### Validations:
- API returns a list of job postings
- Each item contains:
   - id
   - location
   - position
   - seniority
   - salary
- **salary** passes validation:
   - "unknown", or
   - a string like 75k, 90k, 100k, 120, etc.

### Custom command used:

```text
cy.getJobList();   // GET /jobs
```

## 2. POST /create + DELETE /:id

File: job_cafe_api_post_delete.cy.js

### Validations:

- creating a job posting via direct JSON body;
- creating multiple postings from **params.json**;
- status code **201**;
- the company field matches the submitted payload;
- each created job is removed automatically.

### Deletion performed via custom command:

```text
cy.deletePositionById(id);   // DELETE /{id}?key=adminadmin
```

## Cypress Features Used

- custom commands for simplified API interaction;
- fixtures for reusable test data;
- positive response validations;
- POST → DELETE sequence testing;
- clear separation of tests into GET and POST/DELETE suites.

## How to Run Tests

### 1. Install dependencies:
```text
npm install
```
### 2. Run in UI mode:
```text
npx cypress open
```
### 3. Run in headless mode:
```text
npx cypress run
```