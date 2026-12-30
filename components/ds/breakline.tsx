import type { ComponentProps } from "react"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

// Section divider: the shadcn Separator with our default vertical rhythm.
const Breakline = ({
  className,
  ...props
}: ComponentProps<typeof Separator>) => (
  <Separator className={cn("my-4", className)} {...props} />
)

export default Breakline
