---
name: skill-shadcn-ui
description: "How to use shadcn/ui components correctly in Stonks — rules, patterns, and which components to use"
metadata: 
  node_type: memory
  type: reference
  originSessionId: fc580bbc-6059-481f-94c2-4c007e180de0
---

# Skill: shadcn/ui Usage

## The Rule

**Never use raw HTML elements when a shadcn/ui equivalent exists.** This applies everywhere — pages, layouts, components.

| Instead of | Use |
|---|---|
| `<button>` | `<Button>` |
| `<input>` | `<Input>` |
| `<label>` | `<Label>` |
| `<select>` | shadcn `<Select>` |
| `<hr>` | `<Separator>` |
| Custom card div | `<Card>`, `<CardHeader>`, `<CardContent>`, `<CardFooter>` |
| Custom badge | `<Badge>` |
| Custom avatar | `<Avatar>`, `<AvatarImage>`, `<AvatarFallback>` |
| Custom dropdown | `<DropdownMenu>` and its sub-components |
| Loading placeholder | `<Skeleton>` |

## cursor-pointer Rule

Every interactive element must have `cursor-pointer`:

```tsx
<Button className="cursor-pointer">Click me</Button>
```

## Common Component Imports

```tsx
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
```

## Adding New shadcn Components

```bash
npx shadcn@latest add <component-name>
```
