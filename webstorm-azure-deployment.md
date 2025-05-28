# Deploying to Azure Static Web App from WebStorm

This guide provides step-by-step instructions for deploying your Angular application to Azure Static Web App directly from WebStorm IDE.

## Prerequisites

1. An Azure account with an active subscription
2. An existing Azure Static Web App resource (or permissions to create one)
3. WebStorm IDE installed
4. Node.js and npm installed

## Setup Options

There are two main approaches to deploy from WebStorm to Azure Static Web App:

1. **Using the Static Web Apps CLI (SWA CLI)** - Recommended for local development and testing
2. **Using WebStorm's External Tools** - For integrating deployment into your IDE workflow

## Option 1: Using Static Web Apps CLI

### Step 1: Install the Static Web Apps CLI

Open the Terminal in WebStorm (Alt+F12) and run:

```bash
npm install -g @azure/static-web-apps-cli
```

### Step 2: Build Your Angular Application

```bash
npm run build --configuration=production
```

This will create a production build in the `dist` folder.

### Step 3: Deploy to Azure Static Web App

```bash
swa deploy ./dist --env production --deployment-token <YOUR_DEPLOYMENT_TOKEN>
```

Replace `<YOUR_DEPLOYMENT_TOKEN>` with your Azure Static Web App deployment token.

To get your deployment token:
1. Go to the Azure Portal
2. Navigate to your Static Web App resource
3. Go to "Manage deployment token" under "Settings"
4. Copy the token

## Option 2: Configure WebStorm External Tools

### Step 1: Create a Deployment Script

Create a file named `deploy-to-azure.ps1` (for Windows) or `deploy-to-azure.sh` (for macOS/Linux) in your project root:

For Windows (PowerShell):
```powershell
param(
    [string]$deploymentToken
)

# Build the application
Write-Host "Building application..."
npm run build --configuration=production

# Install SWA CLI if not already installed
if (!(Get-Command swa -ErrorAction SilentlyContinue)) {
    Write-Host "Installing Static Web Apps CLI..."
    npm install -g @azure/static-web-apps-cli
}

# Deploy to Azure
Write-Host "Deploying to Azure Static Web App..."
swa deploy ./dist --env production --deployment-token $deploymentToken
```

For macOS/Linux (Bash):
```bash
#!/bin/bash

# Build the application
echo "Building application..."
npm run build --configuration=production

# Install SWA CLI if not already installed
if ! command -v swa &> /dev/null; then
    echo "Installing Static Web Apps CLI..."
    npm install -g @azure/static-web-apps-cli
fi

# Deploy to Azure
echo "Deploying to Azure Static Web App..."
swa deploy ./dist --env production --deployment-token $1
```

Make the script executable (for macOS/Linux):
```bash
chmod +x deploy-to-azure.sh
```

### Step 2: Configure External Tool in WebStorm

1. In WebStorm, go to **File > Settings** (or **WebStorm > Preferences** on macOS)
2. Navigate to **Tools > External Tools**
3. Click the **+** button to add a new tool
4. Configure the tool:
   - **Name**: Deploy to Azure Static Web App
   - **Program**: 
     - Windows: `powershell.exe`
     - macOS/Linux: `/bin/bash`
   - **Arguments**: 
     - Windows: `-File "$ProjectFileDir$\deploy-to-azure.ps1" "your-deployment-token"`
     - macOS/Linux: `"$ProjectFileDir$/deploy-to-azure.sh" "your-deployment-token"`
   - **Working directory**: `$ProjectFileDir$`
5. Click **OK** to save

Replace `"your-deployment-token"` with your actual Azure Static Web App deployment token.

### Step 3: Run the External Tool

1. Go to **Tools > External Tools > Deploy to Azure Static Web App**
2. The deployment process will run in the WebStorm terminal

## Security Considerations

- Do not commit your deployment token to source control
- Consider using environment variables or a secure vault for storing sensitive tokens
- For team environments, set up proper CI/CD pipelines instead of direct deployments

## Troubleshooting

If you encounter issues during deployment:

1. Check that your deployment token is correct and not expired
2. Ensure your Angular application builds successfully
3. Verify that the Static Web Apps CLI is installed correctly
4. Check the WebStorm terminal for specific error messages

## Additional Resources

- [Azure Static Web Apps Documentation](https://docs.microsoft.com/en-us/azure/static-web-apps/)
- [Static Web Apps CLI Documentation](https://github.com/Azure/static-web-apps-cli)
- [WebStorm External Tools Documentation](https://www.jetbrains.com/help/webstorm/settings-tools-external-tools.html)
