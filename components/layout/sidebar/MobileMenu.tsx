import { IconHome, IconLayoutGrid } from "@tabler/icons-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { type FC, useContext } from "react"
import { MenuContext } from "@/common/context/MenuContext"
import ThemeToggleButton from "@/components/blocks/ThemeToggleButton"
import Breakline from "@/components/ds/breakline"
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer"
import Navigation from "./Navigation"

interface MobileMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const MobileMenu: FC<MobileMenuProps> = ({ open, onOpenChange }) => {
  const { hideNavbar } = useContext(MenuContext)
  const pathname = usePathname()
  const isHome = pathname === "/"

  return (
    <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle>
      <DrawerContent className="border-border/80 bg-background max-h-[86dvh] rounded-b-none px-5 pt-0 pb-[calc(env(safe-area-inset-bottom)+0.9rem)] shadow-[0_-12px_35px_rgba(0,0,0,0.22)] sm:inset-x-4 sm:mx-auto sm:max-w-2xl sm:rounded-t-[34px] sm:rounded-b-none sm:border lg:hidden">
        <DrawerTitle className="sr-only">Mobile navigation menu</DrawerTitle>
        <div className="-mx-5 min-h-0 flex-1 overflow-y-auto px-5">
          <Navigation excludedHrefs={[isHome ? "/dashboard" : "/"]} />

          <Breakline className="mt-3 mb-4" />
        </div>

        <div className="border-border/60 bg-background/95 supports-backdrop-filter:bg-background/80 -mx-5 shrink-0 border-t px-5 pt-3 backdrop-blur">
          <div className="grid grid-cols-[auto_1fr] items-center gap-3">
            <div className="inline-flex h-13 w-13 items-center justify-center rounded-2xl">
              <ThemeToggleButton />
            </div>
            <Link
              href={isHome ? "/dashboard" : "/"}
              className="bg-secondary text-foreground hover:bg-secondary/85 inline-flex h-13 items-center justify-center gap-2 rounded-2xl px-4 font-medium transition-colors"
              onClick={hideNavbar}
            >
              {isHome ? <IconLayoutGrid size={18} /> : <IconHome size={18} />}
              <span>{isHome ? "Dashboard" : "Home"}</span>
            </Link>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}

export default MobileMenu
