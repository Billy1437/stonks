"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useRef, useState, useEffect, useCallback } from "react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { authClient } from "@/lib/auth-client"
import { searchStocks } from "@/server/actions/finnhub.actions"
import type { StockSearchResult } from "@/lib/types"
import {
  Search,
  X,
  TrendingUp,
  User,
  LogOut,
  Loader2,
} from "lucide-react"

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/favourites", label: "Favourites" },
] as const

export function Navbar({
  session,
}: {
  session: { user: { name: string; email: string; image?: string | null } }
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<StockSearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  const initials = session.user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  const handleSignOut = useCallback(async () => {
    await authClient.signOut()
    router.push("/sign-in")
  }, [router])

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus()
    } else {
      setQuery("")
      setResults([])
    }
  }, [searchOpen])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)

    if (!query.trim()) {
      setResults([])
      setLoading(false)
      return
    }

    setLoading(true)
    debounceRef.current = setTimeout(async () => {
      const data = await searchStocks(query)
      setResults(data)
      setLoading(false)
    }, 400)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query])

  return (
    <>
      <nav
        className="h-20 shrink-0 flex items-center px-3 sm:px-6 gap-2 sm:gap-6 z-40"
        style={{
          backgroundColor: "#F0F0EB",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        }}
      >
        {/* Left — Logo */}
        <Link href="/dashboard" className="shrink-0">
          <img
            src="/assets/logo.svg"
            alt="Stonks"
            className="h-6 sm:h-8 w-auto transition-transform duration-300 hover:scale-105"
            style={{ width: "clamp(90px, 20vw, 140px)" }}
          />
        </Link>

        {/* Center — Nav links */}
        <div className="flex items-center gap-0 sm:gap-1 flex-1 justify-end sm:justify-center">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href}>
              <Button
                variant="ghost"
                className={`text-[13px] sm:text-[15px] text-zinc-700 transition-transform duration-300 hover:scale-105 hover:bg-zinc-200/50 px-2 sm:px-4 ${
                  pathname === link.href ? "bg-zinc-200/50 hover:bg-zinc-200/50" : ""
                }`}
                size="lg"
              >
                {link.label}
              </Button>
            </Link>
          ))}
          <Button
            variant="ghost"
            size="icon-lg"
            className="text-zinc-700 transition-transform duration-300 hover:scale-105 hover:bg-zinc-200/50 cursor-pointer"
            onClick={() => setSearchOpen(true)}
          >
            <Search className="size-4" />
          </Button>
        </div>

        {/* Right — Avatar */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-zinc-200/50 cursor-pointer">
              <Avatar className="size-9">
                <AvatarImage src={session.user.image ?? undefined} />
                <AvatarFallback className="bg-zinc-800 text-white text-sm font-medium">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="flex items-center gap-3 px-2 py-1.5">
              <div className="flex size-9 items-center justify-center rounded-full bg-muted">
                <User className="size-4 text-muted-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{session.user.name}</span>
                <span className="text-xs text-muted-foreground truncate">
                  {session.user.email}
                </span>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleSignOut}
              className="text-red-500 focus:text-red-500 cursor-pointer"
            >
              <LogOut className="mr-2 size-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>

      {/* Search overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/30 flex justify-center"
          onClick={() => setSearchOpen(false)}
          style={{ paddingTop: "25vh" }}
        >
          <div
            className="bg-white rounded-xl shadow-xl w-full max-w-xl mx-4 h-fit max-h-96 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search bar */}
            <div className="flex items-center gap-3 px-4 py-3 border-b">
              {loading ? (
                <Loader2 className="size-5 text-muted-foreground shrink-0 animate-spin" />
              ) : (
                <Search className="size-5 text-muted-foreground shrink-0" />
              )}
              <input
                ref={inputRef}
                type="text"
                placeholder="Search stocks..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 border-none bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => setSearchOpen(false)}
                className="cursor-pointer"
              >
                <X className="size-5 text-muted-foreground" />
              </Button>
            </div>

            {/* Results */}
            <div className="flex-1 overflow-y-auto">
              {query.trim() && !loading && results.length === 0 && (
                <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                  No results found.
                </div>
              )}
              {!query.trim() && !loading && (
                <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                  Start typing to search for stocks.
                </div>
              )}
              {results.map((stock) => (
                <Button
                  key={stock.symbol}
                  variant="ghost"
                  className="w-full flex items-center gap-3 px-4 py-3 h-auto justify-start rounded-none cursor-pointer"
                  onClick={() => {
                    setSearchOpen(false)
                    router.push(`/stock/${stock.symbol}`)
                  }}
                >
                  <TrendingUp className="size-4 text-muted-foreground shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{stock.symbol}</div>
                    <div className="text-xs text-muted-foreground truncate">
                      {stock.name}
                    </div>
                  </div>
                  {stock.exchange && (
                    <span className="text-[11px] text-muted-foreground shrink-0 px-1.5 py-0.5 rounded bg-muted">
                      {stock.exchange}
                    </span>
                  )}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
