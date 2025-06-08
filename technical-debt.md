# Technical Debt Documentation for MyCV Angular Project

## Overview
This document provides a comprehensive list of technical debt issues identified in the MyCV Angular project. These issues should be addressed to improve code quality, maintainability, and performance.

## Angular and Clarity Design System Integration

1. **Mixed Clarity Design System Versions**
   - The project uses both `@cds/core` (modern Core Components Design System) and `@clr/ui` (older Clarity UI)
   - This creates inconsistency in component usage and styling approaches
   - **Location**: `angular.json` (lines 34-36), various component files

2. **Style Loading in Angular Configuration**
   - Styles are loaded in a way that might not be optimal for newer Angular versions
   - **Location**: `angular.json` (lines 32-37)

3. **High Component Style Budgets**
   - The budgets for component styles are quite high (12kB warning, 16kB error)
   - This suggests there might be large inline styles or inefficient CSS
   - **Location**: `angular.json` (lines 49-52)
~~~~
## Home Component Issues

1. ~~**Excessive Inline Styles**~~ (RESOLVED)
   - ~~The home component HTML contains numerous inline styles~~
   - ~~This makes maintenance difficult and violates separation of concerns~~
   - **Resolution**: Inline styles have been replaced with proper CSS classes in the component's stylesheet
   - **Location**: `src/app/components/home/home.component.html`

2. **Large CSS File**
   - The home component CSS file is nearly 600 lines long
   - This indicates potential lack of style reuse and modularization
   - **Location**: `src/app/components/home/home.component.css`

3. **Unused Component Code**
   - The home component contains onboarding steps and methods that don't appear to be used in the template
   - **Location**: `src/app/components/home/home.component.ts` (lines 58-103)

4. **Inconsistent Clarity Component Usage**
   - Some parts use modern CDS layout patterns while others use older Clarity grid system
   - **Location**: `src/app/components/home/home.component.html`

## General Issues

1. **Console Logging in Production Code**
   - Debug console.log statements remain in the production code
   - **Location**: `src/app/app.component.ts` (lines 116-120, 130-134)

2. **Inconsistent Theme Implementation**
   - Theme-specific styles are scattered across component CSS files using host-context
   - A more centralized theming approach would be more maintainable
   - **Location**: Various component CSS files

3. **Legacy Code Comments**
   - Comments referencing "Legacy hero styles for backward compatibility"
   - Suggests the presence of outdated code that should be refactored
   - **Location**: `src/app/components/home/home.component.css` (line 185)

## Recommendations

1. **Standardize on Modern Clarity Design System**
   - Migrate fully to `@cds/core` and remove `@clr/ui` dependencies
   - Update components to use modern CDS patterns consistently

2. **Refactor CSS**
   - Extract common styles to shared files
   - Remove inline styles in favor of class-based styling
   - Implement a more structured approach to theming

3. **Clean Up Unused Code**
   - Remove unused methods, variables, and commented-out code
   - Eliminate debug console.log statements

4. **Optimize Bundle Size**
   - Review and optimize large component styles
   - Consider code splitting for better initial load performance
