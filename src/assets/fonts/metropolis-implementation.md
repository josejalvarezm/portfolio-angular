# Metropolis Font Implementation

This document explains how the Metropolis font has been implemented in this Angular 19 project that uses Clarity Design.

## Overview

The Metropolis font is a modern, geometric sans-serif font that is used by Clarity Design System. It provides a clean, professional look that complements the Clarity Design components.

## Implementation Details

The implementation consists of the following components:

1. **Font Files**: The Metropolis font files need to be downloaded from the [Metropolis GitHub repository](https://github.com/dw5/Metropolis) and placed in the `src/assets/fonts/metropolis` directory.

2. **CSS Declarations**: A CSS file (`metropolis.css`) has been created in the `src/assets/fonts/metropolis` directory that contains all the necessary `@font-face` declarations for the different weights and styles of the Metropolis font.

3. **Global Styles**: The main `styles.css` file has been updated to import the Metropolis CSS file and set the Metropolis font as the primary font in the font-family stack.

4. **Helper Script**: A PowerShell script (`download-fonts.ps1`) has been created to help developers download and set up the font files easily.

5. **Documentation**: A README file has been added to the `src/assets/fonts/metropolis` directory with detailed instructions on how to set up the font.

## How to Use

The Metropolis font is now the primary font for the application. It will be used automatically for all text elements once the font files are added to the project.

To add the font files, follow the instructions in the README file in the `src/assets/fonts/metropolis` directory.

## Font Weights

The Metropolis font is available in the following weights:

- Thin (100)
- Extra Light (200)
- Light (300)
- Regular (400)
- Medium (500)
- Semi Bold (600)
- Bold (700)
- Extra Bold (800)
- Black (900)

Each weight is available in both normal and italic styles.

## Benefits

Using the Metropolis font provides several benefits:

1. **Consistency with Clarity Design**: Metropolis is the font used by Clarity Design, so using it ensures consistency with the design system.

2. **Modern Appearance**: Metropolis is a modern, geometric sans-serif font that gives the application a clean, professional look.

3. **Readability**: Metropolis is designed for good readability on screens, making it ideal for web applications.

4. **Versatility**: With its wide range of weights and styles, Metropolis can be used for various purposes, from headings to body text.

## Fallback Fonts

If for any reason the Metropolis font cannot be loaded, the application will fall back to the system font stack:

```css
-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"
```

This ensures that the application will still look good even if the Metropolis font is not available.
