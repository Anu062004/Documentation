# Hawkeye Documentation

Documentation site for the Hawkeye incident reporting system, built with Docusaurus.

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The site will be available at `http://localhost:3000`.

### Build

```bash
npm run build
```

This generates static content in the `build` directory.

## 📚 Documentation Structure

- **AI Logic** - AI/ML logic and prediction system
- **Routine Flow** - System workflows and processes
- **Task Scheduling Logic** - Scheduled tasks and background jobs
- **DB Schema** - Database structure and schema

## 🌐 ML Model Deployment

The ML model is deployed on **BentoML Cloud**:

- **Production API**: [https://failure-prediction-prod-0d460137.mt-guc1.bentoml.ai](https://failure-prediction-prod-0d460137.mt-guc1.bentoml.ai)
- **Playground**: [https://service12.cloud.bentoml.com/deployments/failure-prediction-prod/playground](https://service12.cloud.bentoml.com/deployments/failure-prediction-prod/playground)

## 🚢 Deployment

### Vercel

This site is configured for automatic deployment on Vercel:

1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Docusaurus project
3. Deployments happen automatically on every push to main

The site is configured with:
- Build command: `npm run build`
- Output directory: `build`
- Node.js version: 18+

## 📁 Project Structure

```
docs/
├── docs/              # Documentation markdown files
├── src/               # React components and CSS
├── static/            # Static assets (images, etc.)
├── docusaurus.config.ts
├── sidebars.ts
└── package.json
```

## 🔧 Configuration

- **Framework**: Docusaurus 3.5.0
- **Node.js**: >= 18.0
- **Package Manager**: npm

## 📝 License

See the main [Hawkeye repository](https://github.com/SCARPxVeNOM/hawkeye) for license information.
