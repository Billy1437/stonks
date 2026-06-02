"use client"

import { useState } from "react"
import { Star, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { addFavourite, removeFavourite } from "@/server/actions/favourites.actions"

export function FavouriteToggle({
  symbol,
  companyName,
  initialFavourited,
}: {
  symbol: string
  companyName: string
  initialFavourited: boolean
}) {
  const [favourited, setFavourited] = useState(initialFavourited)
  const [pending, setPending] = useState(false)

  const handleToggle = async () => {
    if (pending) return
    setPending(true)

    const prev = favourited
    setFavourited(!favourited)

    try {
      if (prev) {
        await removeFavourite(symbol)
      } else {
        await addFavourite(symbol, companyName)
      }
    } catch {
      setFavourited(prev)
    }
    setPending(false)
  }

  return (
    <Button
      variant={favourited ? "secondary" : "outline"}
      className="cursor-pointer"
      disabled={pending}
      onClick={handleToggle}
    >
      {pending ? (
        <Loader2 className="size-4 animate-spin mr-2" />
      ) : (
        <Star
          className={`size-4 mr-2 ${favourited ? "fill-amber-500 text-amber-500" : "text-zinc-400"}`}
        />
      )}
      {favourited ? "Favourited" : "Add to Favourites"}
    </Button>
  )
}
