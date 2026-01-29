# SauceDemo Test Automation Framework

A comprehensive test automation framework using **Playwright** with **TypeScript** for testing the SauceDemo e-commerce website (https://www.saucedemo.com/).

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Test Coverage](#test-coverage)
- [Configuration](#configuration)
- [Design Patterns](#design-patterns)
- [Reports](#reports)
- [CI/CD](#cicd)
- [Troubleshooting](#troubleshooting)

## Overview

This framework implements the Page Object Model (POM) design pattern to provide a maintainable, scalable, and robust test automation solution for the SauceDemo e-commerce application. It covers end-to-end testing for user authentication, product browsing, cart management, and checkout processes.

## Features

- **Page Object Model Architecture**: Clean separation between test logic and page interaction logic
- **TypeScript Support**: Type-safe test code with compile-time error checking
- **Cross-Browser Testing**: Tests run on Chromium, Firefox, and WebKit
- **Parallel Execution**: Optimized test execution with Playwright's parallel testing
- **Comprehensive Reporting**: HTML reports with screenshots and videos on failure
- **Reusable Components**: Modular page objects and utility functions
- **Test Data Management**: Centralized test data for easy maintenance
- **CI/CD Integration**: GitHub Actions workflow for automated testing

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Playwright | ^1.49.1 | Test automation framework |
| TypeScript | ^5.7.2 | Type-safe JavaScript |
| Node.js | 20+ | Runtime environment |
| ESLint | ^9.18.0 | Code linting |
| Prettier | ^3.4.2 | Code formatting |

## Project Structure

```
test-task-avenga/
├── .github/workflows/          # CI/CD pipelines
│   └── ci.yml                  # GitHub Actions workflow
├── config/                     # Configuration files
│   └── env.ts                  # Environment and selector configurations
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── header.component.ts
│   │   └── inventory-item.ts
│   ├── data/                   # Test data
│   │   ├── products.ts         # Product data
│   │   ├── test-data.ts        # Generic test data
│   │   └── users.ts            # User credentials
│   ├── pages/                  # Page Object Models
│   │   ├── base.page.ts        # Base page with common methods
│   │   ├── cart.page.ts        # Cart page
│   │   ├── checkout.page.ts    # Checkout pages
│   │   ├── login.page.ts       # Login page
│   │   ├── products.page.ts    # Products page
│   │   └── sidebar.page.ts     # Burger menu/sidebar
│   ├── tests/                  # Test suites
│   │   ├── auth/               # Authentication tests
│   │   ├── cart/               # Cart tests
│   │   ├── checkout/           # Checkout tests
│   │   ├── menu/               # Menu tests
│   │   └── products/           # Products tests
│   ├── types/                  # TypeScript type definitions
│   │   └── index.ts
│   └── utils/                  # Helper functions
│       ├── assertions.ts       # Custom assertions
│       ├── constants.ts        # Test constants
│       └── helpers.ts          # Common helpers
├── reports/                    # Test reports (generated)
├── test-results/               # Playwright test results
├── .eslintrc.json             # ESLint configuration
├── .prettierrc                # Prettier configuration
├── package.json               # Project dependencies and scripts
├── playwright.config.ts       # Playwright configuration
└── tsconfig.json              # TypeScript configuration
```

## Prerequisites

Before setting up the project, ensure you have the following installed:

- **Node.js**: v20 or higher ([Download](https://nodejs.org/))
- **npm**: v9 or higher (comes with Node.js)
- **Git**: For version control

## Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd test-task
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers**:
   ```bash
   npx playwright install
   ```

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests in Headed Mode (watch browser)

```bash
npm test -- --headed
```

### Run Tests with UI Mode

```bash
npm test -- --ui
```

### Run Tests on Specific Browser

```bash
# Chromium
npm test -- --project=chromium

# Firefox
npm test -- --project=firefox

# WebKit
npm test -- --project=webkit
```

### Run Specific Test File

```bash
npm test -- login.spec.ts
```

### Run Tests Matching Pattern

```bash
# Run all authentication tests
npm test -- auth

# Run all cart tests
npm test -- cart
```

### Debug Tests

```bash
npm test -- --debug
```

### Run Tests in Debug Mode with headed browser

```bash
npm test -- --debug --headed
```

## Test Coverage

### Authentication Tests
- Valid login with different user types
- Invalid login scenarios (wrong username/password, empty fields)
- Locked user account handling
- Error message verification
- Logout functionality

### Products Page Tests
- Product display verification
- Product sorting (Name A-Z, Name Z-A, Price Low-High, Price High-Low)
- Product information validation (name, price, description, image)
- Product count verification

### Cart Tests
- Add single and multiple products to cart
- Cart badge count updates
- Remove products from cart
- Cart page navigation
- Cart item verification
- Continue shopping functionality

### Checkout Tests
- Complete checkout flow
- Form validation (empty fields, invalid data)
- Order summary verification
- Total calculation verification
- Order completion
- Cancel checkout flow

### Menu Tests
- Open and close sidebar menu
- Menu item navigation
- Logout from menu
- Reset app state functionality

## Configuration

### Playwright Configuration (`playwright.config.ts`)

Key configuration options:

```typescript
{
  baseURL: 'https://www.saucedemo.com',
  timeout: 10000,
  retries: 0, // Set to 2 in CI
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
}
```

### Environment Configuration (`config/env.ts`)

Customize environment-specific settings:

- Base URL
- Timeout values
- Browser selection
- Screenshot/video settings
- User credentials

#### Environment Variables

You can override default settings using environment variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `BASE_URL` | Base URL of the application | `https://www.saucedemo.com` |
| `SAUCE_USERNAME` | Username for login | `standard_user` |
| `SAUCE_PASSWORD` | Password for login | `secret_sauce` |
| `BROWSER` | Browser to run tests on | `chromium` |
| `HEADLESS` | Run tests in headless mode | `true` |
| `SCREENSHOT_ON_FAILURE` | Capture screenshots on failure | `true` |
| `VIDEO_ON_FAILURE` | Capture videos on failure | `true` |
| `CI` | Enable CI mode (auto-retry) | `false` |

**Example usage:**

```bash
# Run tests with custom credentials
SAUCE_USERNAME=my_user SAUCE_PASSWORD=my_pass npm test

# Run tests against a different environment
BASE_URL=https://staging.saucedemo.com npm test

# Run tests on Firefox in headed mode
BROWSER=firefox HEADLESS=false npm test
```

### TypeScript Configuration (`tsconfig.json`)

TypeScript compiler options for type safety and modern JavaScript features.

## Design Patterns

### Page Object Model (POM)

The framework uses the Page Object Model pattern:

- **Base Page**: Common methods inherited by all page objects
- **Page Objects**: Separate classes for each page (Login, Products, Cart, etc.)
- **Components**: Reusable UI components (Header, InventoryItem)
- **Tests**: Clean test logic using page objects

### Test Data Management

Centralized test data in `src/data/`:
- User credentials and types
- Product information
- Test data for various scenarios
- Expected results

### Utility Functions

Reusable utilities in `src/utils/`:
- Helper functions for common operations
- Custom assertions
- Test constants

## Reports

### HTML Report

After test execution, view the HTML report:

```bash
npx playwright show-report reports/html-report
```

Or open the report in a browser:
```bash
open reports/html-report/index.html  # macOS
start reports/html-report/index.html  # Windows
xdg-open reports/html-report/index.html  # Linux
```

### Screenshots & Videos

Screenshots and videos are automatically captured on test failures and stored in `test-results/`.

### Test Results JSON

Test results are exported to `reports/test-results.json` for CI/CD integration.

## CI/CD

### GitHub Actions

The framework includes a GitHub Actions workflow (`.github/workflows/ci.yml`) that:

1. Runs on push/PR to main/develop branches
2. Installs dependencies
3. Runs ESLint
4. Executes tests on Chromium, Firefox, and WebKit
5. Uploads test results, reports, screenshots, and videos as artifacts
6. Comments on PRs with test results

### CI/CD Environment Variables

- `CI`: Automatically set to `true` in GitHub Actions
- `HEADLESS`: Set to `false` to run tests in headed mode

## Troubleshooting

### Issue: Tests fail with "Browser not found"

**Solution**: Install Playwright browsers:
```bash
npx playwright install
```

### Issue: TypeScript compilation errors

**Solution**: Ensure TypeScript is installed and dependencies are up to date:
```bash
npm install
npm run lint -- --fix
```

### Issue: Tests timeout frequently

**Solution**: Increase timeout in `playwright.config.ts` or specific test:
```typescript
test.setTimeout(60000);
```

### Issue: Cannot connect to saucedemo.com

**Solution**: Check your internet connection and ensure https://www.saucedemo.com is accessible.

### Issue: Video/Screenshot not captured

**Solution**: Ensure the test failed (media is only captured on failures by default). To capture always, update `playwright.config.ts`:
```typescript
use: {
  screenshot: 'on',
  video: 'on',
}
```

### Issue: ESLint errors

**Solution**: Run ESLint with auto-fix:
```bash
npm run lint -- --fix
```

## Code Quality

### Linting

Run ESLint:
```bash
npm run lint
```

Auto-fix linting issues:
```bash
npm run lint -- --fix
```

### Formatting

Check code formatting:
```bash
npm run format:check
```

Format code:
```bash
npm run format
```

## Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Page Object Model](https://www.selenium.dev/documentation/test_practices/encouraged_page_object_models/)
- [SauceDemo Website](https://www.saucedemo.com/)

## License

MIT

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request
