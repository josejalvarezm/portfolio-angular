# Manual CD Pipeline for Azure Static Web App

This document describes how to set up and use the manual CD pipeline for deploying the CV application to Azure Static Web App.

## Overview

The manual CD pipeline (`azure-pipelines-cd-manual.yml`) provides:
- Manual approval before deployment
- Secure handling of Azure Static Web App deployment tokens
- Deployment to production environment
- Deployment verification

## Setup Instructions

### 1. Create the Azure Static Web App

If you haven't already created an Azure Static Web App:

1. Log in to the [Azure Portal](https://portal.azure.com/)
2. Create a new Azure Static Web App resource:
   - Click on "Create a resource"
   - Search for "Static Web App" 
   - Select "Static Web App" from the results
   - Click "Create"
3. Fill in the basic information:
   - **Subscription**: Select your Azure subscription
   - **Resource Group**: Create a new one or select an existing one
   - **Name**: Enter a name for your static web app (e.g., "my-cv-app")
   - **Region**: Select a region close to your target audience
   - **SKU**: Select the tier (Free is sufficient for most personal projects)
4. For the deployment details:
   - **Deployment source**: Select "Other" (since you're using Azure DevOps)

### 2. Create Variable Group in Azure DevOps

Follow the instructions in the `azure-variable-groups.md` file to create a variable group with your Azure Static Web App deployment token.

### 3. Set Up the CD Pipeline in Azure DevOps

1. Go to your Azure DevOps project
2. Navigate to Pipelines > Pipelines
3. Click "New pipeline"
4. Select "Azure Repos Git" (or your source code location)
5. Select your repository
6. Select "Existing Azure Pipelines YAML file"
7. Select the path to `azure-pipelines-cd-manual.yml`
8. Click "Continue" and then "Save"
9. Rename the pipeline to "MyCV-CD-Manual" (or similar)

## Using the Pipeline

### Running the Manual Deployment

1. Go to the "MyCV-CD-Manual" pipeline in Azure DevOps
2. Click "Run pipeline"
3. Select the build artifact you want to deploy (from your CI pipeline)
4. Click "Run"
5. The pipeline will wait for manual validation
6. When ready to deploy, approve the manual validation step
7. The deployment will proceed to the Azure Static Web App

### Post-Deployment Verification

The pipeline includes a verification stage that will check if the website is accessible after deployment.
Remember to update the URL in the verification script to match your actual Azure Static Web App URL.

## Troubleshooting

If you encounter issues with the deployment:

1. Check the pipeline logs for specific error messages
2. Verify that the variable group is correctly linked to the pipeline
3. Ensure the Azure Static Web App token is still valid
4. Check that the artifact paths match your build output structure
