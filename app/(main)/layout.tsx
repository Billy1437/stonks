import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { Navbar } from "./components/navbar"

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    redirect("/sign-in")
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F5F5F0" }}>
      <Navbar session={session} />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
