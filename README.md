# Salesforce Lead Converter

A web application for converting Salesforce leads via SOAP/XML API with batch processing capabilities.

## Features

- Upload Excel files with lead data (leadId, ownerId, accountId, contactId)
- Configure Salesforce SOAP URL and Bearer Token
- Multiple send modes:
  - **One by One**: Sequential processing with delays
  - **Batch**: Process leads in groups of 5
  - **All at Once**: Simultaneous processing
- Pause/Resume functionality
- Real-time status tracking
- Detailed response viewer
- Error handling and retry capability

## Excel File Format

Your Excel file must contain exactly 4 columns with these headers:

| Column Name | Description | Example |
|------------|-------------|---------|
| `leadId` | Salesforce Lead ID to convert | 00QHZ00000RByJ52AL |
| `ownerId` | ID of the owner after conversion | 005HZ00000GTQxBYAX |
| `accountId` | Existing Account ID to link | 001HZ00000ecBMMYA2 |
| `contactId` | Existing Contact ID to link | 003HZ00000hVFd8YAG |

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Deploying to GitHub Pages

This project is configured for easy deployment to GitHub Pages using the `gh-pages` package.

### Initial Setup

1. Create a repository on GitHub named `Unidas_MS_SalesforceXML`

2. Initialize git and add your remote:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/Unidas_MS_SalesforceXML.git
   git push -u origin main
   ```

### Deploy to GitHub Pages

Run the deploy command:
```bash
npm run deploy
```

This will:
1. Build the production version of your app
2. Create/update the `gh-pages` branch
3. Push the build files to GitHub

### Configure GitHub Pages

1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages**
3. Under **Source**, select:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
4. Click **Save**

Your app will be available at:
```
https://YOUR_USERNAME.github.io/Unidas_MS_SalesforceXML/
```

### Updating the Site

Whenever you make changes:
```bash
npm run deploy
```

This will automatically rebuild and redeploy your application.

## Technologies Used

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (icons)
- XLSX (Excel file parsing)
- gh-pages (deployment)

## License

This project is private and proprietary.
