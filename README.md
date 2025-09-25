# Angular 19 Blog Application

A modern, responsive blog application built with Angular 19 and Clarity Design System that consumes content from a custom blog API.

## Features

- **Modern Angular 19 Architecture**: Built with standalone components and injection tokens
- **Clarity Design System UI**: Clean, professional interface using VMware Clarity components
- **Responsive Design**: Mobile-first responsive layout
- **Custom API Integration**: Connects to custom blog API for dynamic content management
- **Markdown Support**: Rich content rendering with marked and ngx-markdown
- **Mermaid Diagrams**: Support for rendering Mermaid diagrams in blog posts
- **Fast Performance**: Optimized with Angular's latest performance features

## Tech Stack

- **Framework**: Angular 19
- **UI Library**: VMware Clarity Design System
- **Styling**: SCSS with Clarity UI tokens
- **Content Management**: Custom Blog API (api.blog.josealvarez.dev)
- **Markdown Rendering**: ngx-markdown with marked parser
- **Diagram Support**: Mermaid for flowcharts and diagrams
- **Architecture**: Standalone components with dependency injection

## Installation

1. Clone the repository:

```bash
git clone https://github.com/josejalvarezm/blog.repo.public.git
cd blog.repo.public
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
ng serve
```

4. Open your browser and navigate to `http://localhost:4200/`

## Project Structure

```text
src/
 app/
    components/
       blog-list/          # Main blog listing component
       blog-detail/        # Individual article component
       about-blog/         # About page component
    services/
       blog.service.ts            # Custom blog API service
       comment.service.ts         # Comment management
       modal.service.ts           # Modal utilities
       diagram.service.ts         # Mermaid diagram rendering
       related-articles.service.ts # Related articles logic
    models/
       blog.models.ts      # TypeScript interfaces
    config/
        api.config.ts       # API configuration
```

## Available Scripts

- `ng serve` - Start development server
- `ng build` - Build for production
- `ng test` - Run unit tests
- `ng lint` - Run ESLint
- `ng generate component <name>` - Generate new component

## API Integration

The application connects to a custom blog API at `api.blog.josealvarez.dev` to fetch:

- Article titles, slugs, and publication dates
- Rich markdown content with diagram support
- Tags, keywords, and reading time estimates
- Author information and cover images
- Recent articles and individual article details

## Styling

- VMware Clarity Design System theming
- Responsive breakpoints for mobile/desktop
- Custom SCSS with Clarity UI tokens
- Clean typography with proper spacing
- Clarity icons for consistent iconography

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

Jose Alvarez - [@josejalvarezm](https://github.com/josejalvarezm)

Project Link: [https://github.com/josejalvarezm/blog.repo.public](https://github.com/josejalvarezm/blog.repo.public)

## Acknowledgments

- [Angular Team](https://angular.io/) for the amazing framework
- [VMware Clarity](https://clarity.design/) for the design system
- [ngx-markdown](https://github.com/jfcere/ngx-markdown) for markdown rendering
- [Mermaid](https://mermaid.js.org/) for diagram support
