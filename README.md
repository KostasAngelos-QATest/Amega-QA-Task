# Senior QA Test Project

This repository contains a test task for a Senior QA position. The project demonstrates automated testing for both web and mobile platforms using industry-standard tools.

## Overview

- **Web Testing:** Implemented with [Cypress](https://www.cypress.io/)
- **Mobile Testing:** Implemented with [Appium](https://appium.io/) and WebdriverIO

## Structure

```
mobile/
  package.json
  wdio.conf.js
  chromedriver-mobile/
    chromedriver.exe
  tests/
    screenObjects/
      locators.js
    specs/
      TC01_login.js
      TC02_openPosition.js
      TC03_logout.js
web/
  cypress.config.js
  package.json
  cypress/
    downloads/
    e2e/
      landingPage.cy.js
    fixtures/
      example.json
    screenshots/
      landingPage.cy.js/
        ...
    support/
      commands.js
      e2e.js
```

## Getting Started

### Web (Cypress)
1. Navigate to the `web` directory:
   ```powershell
   cd web
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Run Cypress tests:
   ```powershell
   npx cypress open
   ```

### Mobile (Appium + WebdriverIO)
1. Navigate to the `mobile` directory:
   ```powershell
   cd mobile
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Ensure Appium server is running and `chromedriver.exe` is available in `chromedriver-mobile/`.
4. Run mobile tests:
   ```powershell
   npx wdio run wdio.conf.js
   ```

> **Note:** For mobile testing, you must configure the capabilities in `wdio.conf.js` to match your device/emulator settings (e.g., device name, platform version, app package, and app activity).

## Notes
- This project is intended for demonstration and evaluation purposes for a Senior QA role.
- Please ensure Node.js and npm are installed on your system.
- For mobile testing, Appium and the required drivers must be installed and configured.