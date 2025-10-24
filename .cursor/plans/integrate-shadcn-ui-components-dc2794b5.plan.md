<!-- dc2794b5-1d2e-4dbc-9dc1-a14f8efc2ec2 dccd8459-22ec-4c78-af88-409dbb89e1f4 -->
# Integrate shadcn/ui with Tailwind v4

## Setup Phase

Install shadcn/ui CLI and initialize the project with Tailwind v4 configuration:

- Install required dependencies: `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`
- Create `components.json` with Tailwind v4 CSS variables configuration
- Set up `lib/utils.ts` with the `cn` utility function for class merging
- Create `components/ui/` directory structure

## Install Core shadcn/ui Components

Add the following shadcn/ui components needed for MDX rendering:

- **Typography** component for semantic text styling
- **Card** component for content sections
- **Badge** component for tags/labels
- **Button** component for interactive elements
- **Table** component to replace custom table implementation
- **Separator** component for horizontal rules
- **Blockquote/Alert** for quoted content

## Update MDX Components

Refactor `mdx-components.tsx` to use shadcn/ui components and styling:

- Replace heading components (h1-h4) with shadcn Typography variants
- Update paragraph, list, and list item components with shadcn styling
- Replace custom `<a>` component with shadcn-styled links
- Replace `<Table>` with shadcn Table component
- Update `<blockquote>` to use shadcn Alert or custom blockquote styling
- Keep `<code>` component with sugar-high but apply shadcn styling

## Update Global Styles

Integrate shadcn/ui CSS variables into `app/globals.css`:

- Add shadcn's CSS variable definitions for colors, radius, etc.
- Ensure compatibility with existing Tailwind v4 `@theme` syntax
- Maintain existing code syntax highlighting variables
- Keep custom pre/code block styling

## Testing & Verification

Verify all changes work correctly:

- Check that MDX pages render properly with new components
- Ensure dark mode support is maintained
- Validate responsive design on mobile/desktop
- Confirm all links and interactive elements function correctly

### To-dos

- [ ] Initialize shadcn/ui with dependencies, components.json, and lib/utils.ts
- [ ] Install shadcn/ui components (Typography, Card, Badge, Button, Table, Separator)
- [ ] Refactor mdx-components.tsx to use shadcn/ui components and styling
- [ ] Integrate shadcn/ui CSS variables into app/globals.css with Tailwind v4