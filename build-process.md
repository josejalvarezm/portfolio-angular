# Build Process Documentation

## Overview
This document outlines the process of building the Angular 19 project with Clarity Design and the Metropolis font.

## Prerequisites
- Node.js and npm installed
- Angular CLI installed

## Build Steps

1. **Install Dependencies**
   ```
   npm install
   ```
   This ensures all required dependencies are installed.

2. **Download Metropolis Font Files**
   The project uses the Metropolis font, which needs to be downloaded before building. A PowerShell script is provided to automate this process:
   ```
   cd src\assets\fonts\metropolis
   powershell -ExecutionPolicy Bypass -File .\download-fonts.ps1
   cd ..\..\..\..
   ```
   
   The script downloads the Metropolis font files from the GitHub repository and places them in the appropriate directory.

3. **Build the Project**
   ```
   npm run build
   ```
   This command builds the project for production. The output is placed in the `dist/my-cv` directory.

## Build Output
The build output is located in the `dist/my-cv` directory and includes:
- JavaScript bundles
- CSS files
- HTML files
- Assets (including the Metropolis font files)

## Issues Encountered and Solutions

### Issue: Missing Font Files
When attempting to build the project initially, the build failed because the Metropolis font files were missing. The error message indicated that the CSS was referencing font files that didn't exist.

**Solution:**
1. The download script (`download-fonts.ps1`) was updated to search for font files recursively in the downloaded repository.
2. The script was then executed to download the font files.
3. After adding the font files, the build was successful.

### Warning: Budget Exceeded
The build completed with two warnings:
1. The initial bundle size (1.54 MB) exceeded the budget of 1.5 MB by 44.30 kB.
2. The home.component.css file (14.63 kB) exceeded the budget of 12 kB by 2.63 kB.

These warnings don't prevent the build from completing successfully but could be addressed in the future to optimize the application size.

## Conclusion
The project was successfully built with the Metropolis font integrated. The build output is ready for deployment.
