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
swa deploy .\dist --env production --deployment-token $deploymentToken

Write-Host "Deployment completed successfully!"
