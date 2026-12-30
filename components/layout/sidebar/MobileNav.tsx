"use client"

import dynamic from "next/dynamic"
import { type FC, useCallback, useEffect, useMemo, useState } from "react"
import { MenuContext } from "@/common/context/MenuContext"
import MobileMenuButton from "./MobileMenuButton"
import ProfileHeader from "./ProfileHeader"

// The drawer (and its Base UI dialog machinery) only loads on first open,
// same trick as CommandPaletteMount: most visits never open the menu.
const MobileMenu = dynamic(() => import("./MobileMenu"), { ssr: false })

// The only interactive part of the shell: the mobile top bar + its drawer.
// Hidden on desktop via CSS (lg:hidden) so the rest of the shell can stay
// server-rendered.
const MobileNav: FC = () => {
  const [expandMenu, setExpandMenu] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)

  useEffect(() => {
    document.body.style.overflow = expandMenu ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [expandMenu])

  useEffect(() => {
    if (expandMenu) setHasOpened(true)
  }, [expandMenu])

  const hideNavbar = useCallback(() => setExpandMenu(false), [])
  const menuValue = useMemo(() => ({ hideNavbar }), [hideNavbar])

  return (
    <MenuContext.Provider value={menuValue}>
      <div className="border-border bg-background fixed z-10 w-full border-b p-5 shadow-xs lg:hidden">
        <div className="flex items-center justify-between">
          <ProfileHeader imageSize={44} variant="compact" />
          <div className="flex items-center">
            <MobileMenuButton
              expandMenu={expandMenu}
              setExpandMenu={setExpandMenu}
            />
          </div>
        </div>

        {hasOpened ? (
          <MobileMenu open={expandMenu} onOpenChange={setExpandMenu} />
        ) : null}
      </div>
    </MenuContext.Provider>
  )
}

export default MobileNav
