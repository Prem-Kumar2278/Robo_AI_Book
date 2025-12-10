# Research: Docusaurus Site Architecture for Physical AI & Humanoid Robotics Book

## Decision: Docusaurus Structure (single vs multi-doc layout)
**Rationale**: Single doc layout is chosen because the textbook content needs to be consumed as a cohesive learning experience, with modules building on each other sequentially. This approach supports the 12-15 chapter structure with 4 modules as specified in the constitution.
**Alternatives considered**: Multi-doc layout was evaluated but would fragment the learning experience and make it harder to follow the progressive learning path from basic ROS 2 concepts to advanced humanoid control.

## Decision: Content Format (Markdown vs MDX)
**Rationale**: Markdown is chosen to maintain simplicity and focus on content creation. MDX offers more interactive features but adds complexity that may distract from the educational content. The constitution emphasizes educational clarity for AI/Python learners.
**Alternatives considered**: MDX allows for embedded React components and interactive elements, but Markdown is sufficient for textbook content with diagrams and code examples.

## Decision: Theme Customization vs Default
**Rationale**: Moderate customization approach - use Docusaurus default theme with custom styling to match educational branding and maintain readability standards. This balances professional appearance with development efficiency.
**Alternatives considered**: Complete custom theme would offer more control but requires significant development time that could be better spent on content creation.

## Decision: Deployment: GitHub Pages automation method
**Rationale**: Use GitHub Actions for automated deployment from the main branch. This provides reliable, automated deployment while keeping the process simple and aligned with the Spec-Kit Plus methodology.
**Alternatives considered**: Manual deployment was rejected for obvious scalability reasons; Vercel/Netlify alternatives were considered but GitHub Pages integrates better with the overall workflow and is free.

## Decision: Research-concurrent writing approach
**Rationale**: Aligns with the constitution's "Research-concurrent writing approach (build + write together)" principle. This ensures content is continuously validated and updated as new information becomes available.
**Alternatives considered**: Sequential approach (research first, then write) was rejected as it doesn't allow for iterative improvements based on technical discoveries during implementation.

## Decision: APA 7 citation style compliance
**Rationale**: Required by constitution and academic standards. Docusaurus can support APA citations through custom components or Markdown formatting.
**Alternatives considered**: Other citation styles were not considered as APA 7 is explicitly required by the constitution.

## Decision: Site Architecture Sketch
**Rationale**: The site will follow a hierarchical structure that mirrors the textbook organization:
- Home/Introduction
- Module 1: The Robotic Nervous System (ROS 2)
- Module 2: AI Integration with Robotics
- Module 3: Embodied Intelligence
- Module 4: Advanced Applications
- Appendices and References

## Decision: Content Organization by Phases
**Rationale**: Follow the specified phases: Setup → Structure → Content → Review → Deploy. This ensures a systematic approach to building the textbook.

## Technology Stack
- **Static Site Generator**: Docusaurus 3.x
- **Deployment**: GitHub Pages with GitHub Actions
- **Content Format**: Markdown with frontmatter for metadata
- **Styling**: Custom CSS with Docusaurus theme customization
- **Search**: Docusaurus built-in search
- **Navigation**: Hierarchical sidebar matching textbook structure