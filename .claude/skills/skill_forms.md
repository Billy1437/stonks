---
name: skill-forms
description: How to build forms in Stonks using React Hook Form + Zod v4 with shadcn/ui components
metadata: 
  node_type: memory
  type: reference
  originSessionId: fc580bbc-6059-481f-94c2-4c007e180de0
---

# Skill: Forms (React Hook Form + Zod v4)

## Rules

- **All forms** use React Hook Form + Zod v4. No uncontrolled or manual form state ever.
- Always pair with shadcn/ui form components (`<Input>`, `<Button>`, `<Label>`).
- Forms are always Client Components (`"use client"`).

## Pattern

```tsx
"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
})

type FormValues = z.infer<typeof schema>

export function SignInForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  async function onSubmit(data: FormValues) {
    // call a server action or auth method here
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" {...register("email")} />
        {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" {...register("password")} />
        {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
      </div>

      <Button type="submit" disabled={isSubmitting} className="cursor-pointer">
        {isSubmitting ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  )
}
```

## Zod v4 Notes

- Import from `"zod"` (v4 is a single package, same import).
- Use `.string().email()`, `.string().min()`, `.object()`, `.infer<>` as usual.
- v4 uses `z.string().min(1, "Required")` — avoid `z.string().nonempty()` (removed in v4).
