# Data Model: Docusaurus Site Architecture for Physical AI & Humanoid Robotics Book

## Content Entities

### Book
- **Description**: The complete textbook structure
- **Fields**:
  - title: string (Physical AI & Humanoid Robotics)
  - subtitle: string (AI-Native Textbook with RAG Chatbot)
  - author: string/array (author information)
  - version: string (edition/version tracking)
  - modules: Module[] (collection of 4-5 modules)
  - introduction: ContentNode (introductory content)
  - appendices: ContentNode[] (appendix materials)
- **Relationships**: Contains Modules, which contain Chapters
- **Validation**: Must have 12-15 total chapters across 4 modules as per constitution

### Module
- **Description**: Major section of the textbook, organized by topic
- **Fields**:
  - id: string (unique identifier, e.g., "module-1")
  - title: string (descriptive title)
  - description: string (brief overview)
  - chapters: Chapter[] (collection of chapters in this module)
  - lab: ContentNode (hands-on lab component)
  - conceptEssay: ContentNode (theoretical essay component)
  - order: number (sequence in the book)
- **Relationships**: Belongs to Book, contains Chapters
- **Validation**: Each module must include 1 lab and 1 concept essay as per constitution

### Chapter
- **Description**: Individual chapter within a module
- **Fields**:
  - id: string (unique identifier)
  - title: string (chapter title)
  - content: string (main content in Markdown)
  - objectives: string[] (learning objectives)
  - prerequisites: string[] (required knowledge)
  - labTasks: LabTask[] (associated lab exercises)
  - citations: Citation[] (APA 7 format references)
  - module: Module (parent module)
  - order: number (sequence within module)
- **Relationships**: Belongs to Module
- **Validation**: Must comply with Grade 10-12 readability standards

### LabTask
- **Description**: Hands-on exercise component of chapters
- **Fields**:
  - id: string (unique identifier)
  - title: string (task title)
  - description: string (detailed instructions)
  - prerequisites: string[] (required setup/dependencies)
  - steps: string[] (step-by-step instructions)
  - expectedOutcome: string (what success looks like)
  - chapter: Chapter (parent chapter)
- **Relationships**: Belongs to Chapter
- **Validation**: Must be testable and reproducible

### Citation
- **Description**: Academic reference in APA 7 format
- **Fields**:
  - id: string (unique identifier)
  - apaFormatted: string (full APA 7 formatted citation)
  - url: string (optional link)
  - authors: string[] (author names)
  - title: string (work title)
  - journal: string (publication venue)
  - year: number (publication year)
  - accessedDate: string (date accessed)
- **Relationships**: References external academic content
- **Validation**: Must comply with APA 7 standards per constitution

### ContentNode
- **Description**: A piece of content that can be rendered in the textbook
- **Fields**:
  - id: string (unique identifier)
  - title: string (content title)
  - content: string (main content in Markdown)
  - contentType: enum (intro, chapter, appendix, glossary, etc.)
  - readabilityScore: number (Grade 10-12 compliance check)
  - academicIntegrity: boolean (plagiarism check result)
  - validated: boolean (technical accuracy verified)
- **Relationships**: Can be part of Module, Book, or Appendix
- **Validation**: Must pass readability and academic integrity checks

## Navigation Entities

### NavigationItem
- **Description**: An item in the site navigation
- **Fields**:
  - id: string (unique identifier)
  - title: string (display title)
  - path: string (URL path)
  - order: number (display order)
  - children: NavigationItem[] (sub-items)
  - parent: NavigationItem (optional parent item)
- **Relationships**: Hierarchical structure for site navigation
- **Validation**: Must maintain textbook structure hierarchy

### Sidebar
- **Description**: Collection of navigation items for sidebar display
- **Fields**:
  - id: string (unique identifier)
  - items: NavigationItem[] (navigation items in order)
  - type: string (sidebar configuration type)
- **Relationships**: Contains NavigationItems
- **Validation**: Must reflect textbook structure accurately

## Site Configuration

### SiteConfig
- **Description**: Docusaurus site configuration
- **Fields**:
  - title: string (site title)
  - tagline: string (site tagline)
  - url: string (site URL)
  - baseUrl: string (base path)
  - organizationName: string (GitHub org)
  - projectName: string (GitHub project)
  - themeConfig: ThemeConfig (theme settings)
  - presets: string[] (Docusaurus presets)
- **Relationships**: Root configuration for the site
- **Validation**: Must enable GitHub Pages deployment

### ThemeConfig
- **Description**: Theme-specific configuration
- **Fields**:
  - navbar: NavbarConfig (navigation bar settings)
  - footer: FooterConfig (footer settings)
  - prism: PrismConfig (code block settings)
- **Relationships**: Part of SiteConfig
- **Validation**: Must support educational content presentation

## State Management

### ContentState
- **Description**: Tracks content creation and validation state
- **Fields**:
  - entityId: string (reference to content entity)
  - status: enum (draft, in-review, validated, published)
  - lastModified: string (timestamp)
  - validator: string (who validated)
  - validationDate: string (when validated)
- **Relationships**: Links to any content entity
- **Validation**: Must track validation as required by constitution