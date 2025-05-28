# filepath: d:\Code\MyCV\azure-variable-groups.md
# Azure DevOps Variable Groups Setup Guide

## Variable Group: CV-App-Secrets

### Setting Up the Variable Group

1. In Azure DevOps, navigate to **Pipelines** > **Library** 
2. Click on **+ Variable group**
3. Name: `CV-App-Secrets`
4. Description: `Secure credentials for CV App deployments`
5. Variables:
   - **AZURE_STATIC_WEB_APPS_API_TOKEN**
     - Value: `1920330e81c9a875a7ce83b096950af6906c5f1e7759b202d2c2461dd206ae1406-3e3d646d-587f-4700-a6d6-8fa4481543db00313170e973d303`
     - Mark as "Secret" (click the lock icon)
6. Click **Save**

### Linking the Variable Group to Your Pipeline

Add this to your pipeline YAML file to reference the variable group:

```yaml
variables:
  - group: CV-App-Secrets
```

Then use the variable in your deployment task:

```yaml
azure_static_web_apps_api_token: '$(AZURE_STATIC_WEB_APPS_API_TOKEN)'
```

## Important Security Notes

1. The token in this file is just for reference - in Azure DevOps, it will be stored securely and masked in logs
2. Never commit tokens or secrets directly in YAML files in your repository
3. Set up proper permissions on the variable group to restrict access
