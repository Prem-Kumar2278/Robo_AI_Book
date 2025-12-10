# Quickstart Guide: Docusaurus Site for Physical AI & Humanoid Robotics Book

## Prerequisites

- Node.js 18 or higher
- npm or yarn package manager
- Git for version control
- Basic knowledge of Markdown and JavaScript

## Setup Instructions

### 1. Clone and Initialize the Repository

```bash
# Clone your repository
git clone <repository-url>
cd <repository-name>

# Install dependencies
npm install
# or
yarn install
```

### 2. Start the Development Server

```bash
# Start the development server
npm run start
# or
yarn start
```

This command starts a local development server and opens the site in your browser at `http://localhost:3000`. Most changes are reflected live without having to restart the server.

### 3. Project Structure Overview

```
my-website/
├── docs/
│   ├── intro.md
│   ├── module-1/
│   │   ├── index.md
│   │   ├── chapter-1-1.md
│   │   └── ...
│   ├── module-2/
│   └── ...
├── src/
│   ├── components/
│   ├── pages/
│   └── css/
├── static/
├── docusaurus.config.js
├── sidebars.js
└── package.json
```

### 4. Creating New Content

#### Add a New Chapter
1. Create a new Markdown file in the appropriate module folder
2. Add it to the `sidebars.js` file to make it appear in the navigation
3. Use frontmatter to specify metadata:

```markdown
---
title: Chapter Title
sidebar_position: 3
description: Brief description of the chapter
---
```

#### Add a New Module
1. Create a new folder under `docs/` (e.g., `docs/module-2/`)
2. Add an `index.md` file for the module overview
3. Add individual chapter files
4. Update `sidebars.js` to include the new module

### 5. Content Guidelines

#### Writing Content
- Follow APA 7 citation style for all references
- Maintain Grade 10-12 readability standards
- Include hands-on lab exercises with clear instructions
- Use diagrams and architecture sketches where appropriate
- Ensure all code examples are reproducible and tested

#### Frontmatter for Chapters
```markdown
---
title: Understanding ROS 2 Architecture
sidebar_position: 1
description: Learn the core concepts of ROS 2 as a robotic nervous system
keywords: [ros2, architecture, robotics, ai]
---
```

### 6. Build and Deploy

#### Local Build
```bash
npm run build
# or
yarn build
```

This command generates static content into the `build` directory and can be served using any static content hosting service.

#### Deployment to GitHub Pages
The site is configured for GitHub Pages deployment with GitHub Actions. When you push changes to the main branch, the workflow will automatically build and deploy the site.

### 7. Validation Process

#### Content Validation
1. Run the build command to check for errors: `npm run build`
2. Verify all internal links work: `npm run serve` (after build)
3. Check readability with tools like Hemingway Editor
4. Validate citations follow APA 7 format

#### Technical Validation
1. Test all code examples in the target environment
2. Verify diagrams and images load correctly
3. Ensure mobile responsiveness
4. Check search functionality

### 8. Common Commands

```bash
# Start development server
npm run start

# Build static files
npm run build

# Run Docusaurus doctor to check for common issues
npm run serve

# Deploy to GitHub Pages
npm run deploy
```

### 9. Troubleshooting

- **Page not loading**: Check the browser console for errors and ensure the file is properly linked in `sidebars.js`
- **Images not showing**: Place images in the `static/img/` directory and reference with absolute paths like `/img/filename.png`
- **Build errors**: Run `npx docusaurus doctor` to identify common configuration issues