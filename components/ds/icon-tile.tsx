import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

/**
 * Square leading tile for list rows: a monogram, a react-icons glyph, or a logo.
 * Decorative by default — the row's text carries the meaning.
 */
const IconTile = ({ className, ...props }: ComponentProps<"span">) => (
  <span
    aria-hidden="true"
    data-slot="icon-tile"
    className={cn(
      "border-border bg-muted text-muted-foreground ring-border/50 ring-offset-background flex size-7 shrink-0 items-center justify-center rounded-md border text-sm font-medium ring-1 ring-offset-1 select-none [&_svg]:size-3.5",
      className
    )}
    {...props}
  />
)

export default IconTile
