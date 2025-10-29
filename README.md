# VNA - React Atomic Design Project

A React project built with Atomic Design pattern, TypeScript, SCSS, and Tailwind CSS with `vna-` prefix.

## Project Structure

```
vna/
├── src/
│   ├── components/
│   │   ├── atoms/          # Basic building blocks (Button, Input, Text)
│   │   ├── molecules/      # Simple component groups (FormField, Card)
│   │   ├── organisms/      # Complex components (Header, LoginForm)
│   │   └── templates/      # Page layouts (MainLayout)
│   ├── pages/              # Complete pages (HomePage)
│   ├── styles/             # Global styles and SCSS utilities
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   ├── types/              # TypeScript type definitions
│   └── assets/             # Static assets (images, fonts, icons)
├── App.tsx                 # Root application component
└── main.tsx                # Application entry point
```

## Features

- **Atomic Design Pattern**: Components organized by atomic design principles
  - Atoms: Basic building blocks
  - Molecules: Simple component groups
  - Organisms: Complex components
  - Templates: Page layouts
  - Pages: Complete pages

- **TypeScript**: Fully typed components with excellent IDE support

- **SCSS**: Powerful styling with variables, mixins, and modular styles
  - Custom variables with `vna-` prefix
  - Reusable mixins for common patterns
  - Responsive breakpoints

- **Tailwind CSS**: Utility-first CSS with `vna-` prefix
  - Customized theme colors
  - Configured with PostCSS

- **Path Aliases**: Convenient imports
  - `@atoms/*` - Atomic components
  - `@molecules/*` - Molecule components
  - `@organisms/*` - Organism components
  - `@templates/*` - Template components
  - `@pages/*` - Page components
  - `@styles/*` - Styles
  - `@utils/*` - Utilities
  - `@hooks/*` - Hooks
  - `@types/*` - Types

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

### Preview

```bash
npm run preview
```

## Component Examples

### Atoms

- `Button`: Versatile button component with multiple variants
- `Input`: Form input with error handling
- `Text`: Typography component with size and color variants

### Molecules

- `FormField`: Input with label and error message
- `Card`: Container component with header, body, and footer

### Organisms

- `Header`: Navigation header with logo and actions
- `LoginForm`: Complete login form with validation

### Templates

- `MainLayout`: Main page layout with header

### Pages

- `HomePage`: Example home page showcasing components

## Styling

### SCSS Variables

All SCSS variables are prefixed with `vna-`:
- Colors: `$vna-primary-500`, `$vna-gray-700`, etc.
- Spacing: `$vna-spacing-4`, `$vna-spacing-8`, etc.
- Typography: `$vna-font-size-base`, `$vna-font-weight-medium`, etc.

### Tailwind CSS

All Tailwind classes are prefixed with `vna-`:
- `vna-flex`, `vna-grid`
- `vna-text-center`, `vna-font-bold`
- `vna-bg-primary-500`, `vna-text-gray-700`

### Mixins

Reusable SCSS mixins in `src/styles/mixins.scss`:
- `@include vna-flex-center`
- `@include vna-respond-to('md')`
- `@include vna-transition(color, background-color)`

## License

ISC
