# Forms Designer

An AI-powered drag-and-drop form builder built with Angular and powered by Nx monorepo.

## 📋 Overview

This project consists of two applications:

- **forms-designer** - Angular 21 frontend application with Material Design
- **forms-designer-server** - Express.js backend server with AI integration

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)
- **Git**

### Installation

1. **Extract the repository**

```bash
unzip forms-designer-2.0.0.zip
cd forms-designer-2.0.0
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create or update the `.env` file in `apps/forms-designer-server/.env`:

```env
GOOGLE_API_KEY=your_google_api_key_here
PORT=3000
```

> **Note**: You need a Google API key for the AI features. Get one from [Google AI Studio](https://makersuite.google.com/app/apikey).

## 🏗️ Project Structure

This is an **Nx monorepo** with the following structure:

```
forms-designer/
├── apps/
│   ├── forms-designer/              # Angular frontend application
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── components/      # UI components
│   │   │   │   ├── models/          # Data models
│   │   │   │   └── services/        # Angular services
│   │   │   ├── index.html
│   │   │   ├── main.ts
│   │   │   └── styles.scss
│   │   └── project.json             # Nx project configuration
│   │
│   └── forms-designer-server/       # Express backend application
│       ├── src/
│       │   ├── main.ts              # Express server entry point
│       │   └── assets/
│       ├── .env                     # Environment variables (not in git)
│       ├── project.json             # Nx project configuration
│       ├── tsconfig.app.json
│       └── tsconfig.json
│
├── libs/                            # Shared libraries (currently empty)
├── tools/                           # Nx generators and custom tools
├── dist/                            # Build output
├── nx.json                          # Nx workspace configuration
├── package.json                     # Dependencies and scripts
└── tsconfig.base.json               # Base TypeScript configuration
```

## 🛠️ Development

### Running the Applications

#### Frontend (Angular)

Start the Angular development server:

```bash
npm start
# or
npx nx serve forms-designer
```

The application will be available at `http://localhost:4200/`

#### Backend (Express Server)

Start the Express server:

```bash
npx nx serve forms-designer-server
```

The server will be available at `http://localhost:3000/`

#### Run Both Simultaneously

Open two terminal windows and run each command in separate terminals.

### Development Commands

| Command                          | Description                    |
| -------------------------------- | ------------------------------ |
| `npx nx serve forms-designer`        | Start frontend dev server      |
| `npx nx serve forms-designer-server` | Start backend server           |
| `nx build forms-designer`        | Build frontend for production  |
| `nx build forms-designer-server` | Build backend for production   |
| `nx test forms-designer`         | Run frontend unit tests        |
| `nx graph`                       | Visualize project dependencies |
| `nx affected:build`              | Build only affected projects   |

### Using Nx

This project uses [Nx](https://nx.dev) - a powerful build system with monorepo support.

**Key Nx features used:**

- **Caching**: Build and test results are cached for faster execution
- **Affected commands**: Only build/test what changed
- **Project graph**: Visualize dependencies between projects
- **Code generation**: Use Nx generators to scaffold code

**Useful Nx commands:**

```bash
# Show what would be affected by your changes
nx affected:graph

# Build only affected projects
nx affected:build

# Test only affected projects
nx affected:test

# Run a specific target for a project
nx <target> <project-name>
```

## 🏗️ Backend Setup

### Server Architecture

The Express server (`apps/forms-designer-server`) provides:

- **AI Integration**: Uses `@hashbrownai/google` for AI-powered form generation
- **CORS enabled**: Allows cross-origin requests from the frontend
- **TypeScript**: Fully typed with Express and Node.js types

### API Endpoints

#### POST `/chat`

Streams AI responses for form generation.

**Request Body:**

```json
{
  "prompt": "Create a contact form",
  "context": {}
}
```

**Response:**

- Content-Type: `octet-stream`
- Streams text chunks from the AI model

### Environment Variables

| Variable         | Description                        | Required | Default |
| ---------------- | ---------------------------------- | -------- | ------- |
| `GOOGLE_API_KEY` | Google AI API key for Hashbrown AI | Yes      | -       |
| `PORT`           | Server port                        | No       | 3000    |

### Server Dependencies

The server uses the following key dependencies:

- **express** (^5.2.1) - Web framework
- **@hashbrownai/google** (^0.4.1) - Google AI integration
- **@hashbrownai/core** (^0.4.1) - Core Hashbrown AI functionality
- **cors** (transitive) - CORS middleware
- **@types/express** - TypeScript types for Express
- **@types/node** - TypeScript types for Node.js

### Building the Server

```bash
# Development build
nx build forms-designer-server

# Production build
nx build forms-designer-server --configuration=production
```

Build output is located in `dist/apps/forms-designer-server/`

### Running the Built Server

```bash
node dist/apps/forms-designer-server/src/main.js
```

## 🎨 Frontend Setup

### Technology Stack

- **Angular 21** - Latest Angular with signals and modern features
- **Angular Material 21** - Material Design components
- **Tailwind CSS 4** - Utility-first CSS framework
- **TypeScript 5.9** - Type-safe JavaScript
- **RxJS 7.8** - Reactive programming

### Key Features

- Drag-and-drop form builder
- Multiple field types (text, textarea, select, radio, checkbox, date, buttons, header)
- Real-time form preview
- Field settings panel
- AI-powered form generation
- Modern Angular architecture with signals

### Component Structure

```
app/
├── components/
│   ├── ai-chat/                # AI chat interface
│   ├── credits/                # Credits component
│   ├── field-settings/         # Field configuration panel
│   ├── field-types/            # All field type components
│   ├── form-elements-menu/     # Draggable field menu
│   └── main-canvas/            # Form editor canvas
├── models/                     # TypeScript models
├── services/                   # Angular services
└── themes/                     # Custom themes
```

### Building the Frontend

```bash
# Development build
nx build forms-designer

# Production build
nx build forms-designer --configuration=production
```

Build output is located in `dist/apps/forms-designer/`

## 📦 Building for Production

### Build Everything

```bash
# Build all applications
nx run-many --target=build --all

# Build with production configuration
nx run-many --target=build --all --configuration=production
```

### Build Individual Apps

```bash
# Build frontend
nx build forms-designer --configuration=production

# Build backend
nx build forms-designer-server --configuration=production
```

## 🚢 Deployment

### Frontend Deployment

The frontend build outputs to `dist/apps/forms-designer/`. Deploy these static files to any web server or hosting service:

- **Netlify**
- **Vercel**
- **Firebase Hosting**
- **AWS S3 + CloudFront**
- **Azure Static Web Apps**

### Backend Deployment

The backend build outputs to `dist/apps/forms-designer-server/`. Deploy as a Node.js application:

1. Copy the `dist/apps/forms-designer-server/` directory to your server
2. Install production dependencies (if needed)
3. Set environment variables
4. Run: `node dist/apps/forms-designer-server/src/main.js`

**Deployment platforms:**

- **Heroku**
- **AWS Elastic Beanstalk**
- **Google Cloud Run**
- **Azure App Service**
- **Railway**
- **Render**

### Environment Variables in Production

Ensure you set these environment variables in your production environment:

```env
GOOGLE_API_KEY=your_production_google_api_key
PORT=3000
```

## 🔧 Code Scaffolding

### Using Nx Generators

```bash
# Generate a new Angular component
nx g @nx/angular:component my-component --project=forms-designer

# Generate a new service
nx g @nx/angular:service my-service --project=forms-designer

# Generate a new library
nx g @nx/workspace:library my-lib

# See all available generators
nx list @nx/angular
```

### Using Angular Schematics

```bash
# Generate component (respects project.json settings)
nx g component component-name --project=forms-designer

# Generate service
nx g service service-name --project=forms-designer

# Generate directive
nx g directive directive-name --project=forms-designer
```

## 📚 Project Configuration

### Key Files

- `nx.json` - Nx workspace configuration
- `package.json` - Dependencies and npm scripts
- `tsconfig.base.json` - Base TypeScript configuration
- `apps/*/project.json` - Project-specific configurations
- `.gitignore` - Git ignore rules (includes `.nx/cache`)
- `.prettierrc` - Code formatting rules

### NPM Scripts

| Script          | Description                         |
| --------------- | ----------------------------------- |
| `npm start`     | Start frontend (alias for nx serve) |
| `npm run build` | Build projects (alias for nx build) |
| `npm test`      | Run tests (alias for nx test)       |
| `npm run watch` | Build in watch mode                 |

## 📄 License

This project is licensed under the terms specified in the repository.

## 🔗 Additional Resources

- [Nx Documentation](https://nx.dev)
- [Angular Documentation](https://angular.dev)
- [Angular Material](https://material.angular.io)
- [Hashbrown AI](https://hashbrown.dev)
- [Express.js](https://expressjs.com)
- [Tailwind CSS](https://tailwindcss.com)

## ⚠️ Important Notes

1. **Never commit `.env` files** - The `.env` file is gitignored to protect API keys
2. **Node Modules** - Always run `npm install` after pulling changes
3. **Environment Variables** - Ensure all required environment variables are set before running the server

## 🐛 Troubleshooting

### Common Issues

**Issue**: Server fails to start

- **Solution**: Check that `.env` file exists and contains valid `GOOGLE_API_KEY`

**Issue**: Frontend can't connect to backend

- **Solution**: Ensure backend is running on `http://localhost:3000` and CORS is enabled

**Issue**: Nx commands not found

- **Solution**: Install dependencies with `npm install` or run with `npx nx <command>`

**Issue**: Build fails

- **Solution**: Clear Nx cache with `nx reset` and try again

For more help, run:

```bash
nx --help
nx <command> --help
```
