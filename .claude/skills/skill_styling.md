---
name: skill-styling
description: How to style components in Stonks using Tailwind CSS v4 conventions and project-specific rules
metadata: 
  node_type: memory
  type: reference
  originSessionId: fc580bbc-6059-481f-94c2-4c007e180de0
---

# Skill: Styling (Tailwind CSS v4)

## Key Differences in Tailwind v4

- **No `tailwind.config.ts`** — all theme tokens and custom utilities are defined in `app/globals.css` inside an `@theme {}` block.
- CSS-first configuration: custom colors, animations, fonts go in `globals.css`.

## `animate-fade-in` Rule

Every page-level wrapper div must use `animate-fade-in`:

```tsx
export default function Page() {
  return (
    <div className="animate-fade-in">
      {/* content */}
    </div>
  )
}
```

This animation is declared in `app/globals.css` under `@theme {}`. Do not redefine it elsewhere.

## `globals.css` Structure

```css
@import "tailwindcss";

@theme {
  /* custom tokens go here */
  --animate-fade-in: fade-in 0.3s ease-in-out;

  @keyframes fade-in {
    from { opacity: 0; transform: translateY(4px); }
    to   { opacity: 1; transform: translateY(0); }
  }
}
```

## cursor-pointer

Add `cursor-pointer` to every interactive element:
```tsx
<Button className="cursor-pointer">...</Button>
```

## General Conventions

- Use Tailwind utility classes directly — no custom CSS unless defining tokens/animations in `@theme {}`.
- Responsive design is required (mobile-first).
- Use shadcn/ui's design tokens (`text-destructive`, `bg-card`, `border`, etc.) for consistency.
