import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { BrandingPanel } from "./components/branding-panel"

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <div className="hidden lg:flex w-2/3 bg-[#EEEEE8] flex-col overflow-hidden">
        <BrandingPanel />
      </div>
      <div className="w-full lg:w-1/3 bg-[#F5F5F0] flex items-center justify-center">
        {children}
      </div>
    </div>
  )
}
